import { Request, Response } from 'express';
import Restaurant from '../models/Restaurant';
import { JwtPayload } from 'jsonwebtoken';

// Vendor: Create or Update their single restaurant
export const manageRestaurant = async (req: Request, res: Response) => {
  try {
    const user = req.user as JwtPayload;
    if (!user || user.role !== 'VENDOR') {
      return res.status(403).json({ message: 'Only vendors can manage restaurants' });
    }

    const {
      name,
      description,
      address,
      contactNumber,
      email,
      image,
      legalDocs,
      openingHours,
    } = req.body;

    // Validate essential fields if needed, but Mongoose will handle required checks
    
    // Upsert: Find one by owner, if found update, else create
    // Note: status is not updated here by Vendor (usually needs Admin approval)
    // However, if it's a new restaurant, default is 'inactive' per schema, user flow says 'pending' then 'active' after verification.
    // Let's set status to 'pending' on creation or major update if desired, but user didn't specify re-verify logic.
    // We will trust the schema defaults for new documents unless explicitly set.
    
    const restaurant = await Restaurant.findOneAndUpdate(
      { owner: user.id },
      {
        owner: user.id,
        name,
        description,
        address,
        contactNumber,
        email,
        image,
        legalDocs,
        openingHours,
        // If it was rejected or suspended, maybe they are resubmitting?
        // Let's force status to 'pending' if it was rejected?
        // For now, let's keep it simple. If it's a new creation, it follows schema default (inactive).
        // Let's enforce 'pending' if it is being created or if they want to submit.
        // Actually, user said "after ... filling these data... after admin verification... active".
        // Let's set status to 'pending' so Admin sees it.
        $setOnInsert: { status: 'pending' }
      },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json(restaurant);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Vendor: Get their own restaurant
export const getMyRestaurant = async (req: Request, res: Response) => {
  try {
    const user = req.user as JwtPayload;
    const restaurant = await Restaurant.findOne({ owner: user.id });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.status(200).json(restaurant);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get all restaurants
export const getAllRestaurants = async (req: Request, res: Response) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const restaurants = await Restaurant.find(filter).populate('owner', 'mobileNumber username email');
    res.status(200).json(restaurants);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Get single restaurant by ID
export const getRestaurantById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const restaurant = await Restaurant.findById(id).populate('owner', 'mobileNumber username email');

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.status(200).json(restaurant);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Admin: Verify/Update status
export const updateRestaurantStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, verificationNotes } = req.body;

    if (!['inactive', 'pending', 'active', 'rejected', 'suspended'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      id,
      { status, verificationNotes },
      { new: true }
    );

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.status(200).json(restaurant);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
