import React, { useState } from "react";
import { View, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { TextInput, Button, Text, Snackbar } from "react-native-paper";
import { useAuthActions } from "../auth/useAuth";
import { UserRole } from "@pickfoo/shared-types";
import { styled } from "nativewind";

const StyledView = styled(View);
const StyledScrollView = styled(ScrollView);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledButton = styled(Button);
const StyledKeyboardAvoidingView = styled(KeyboardAvoidingView);

interface LoginScreenProps {
  role: UserRole;
  onLoginSuccess: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  role,
  onLoginSuccess,
}) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"MOBILE" | "OTP">("MOBILE");
  const [error, setError] = useState("");

  const { requestOtp, isRequestingOtp, verifyOtp, isVerifyingOtp } =
    useAuthActions();

  const handleRequestOtp = async () => {
    if (!mobileNumber || mobileNumber.length < 10) {
      setError("Please enter a valid mobile number");
      return;
    }

    setError("");
    try {
      const formattedNumber = mobileNumber.startsWith("+91")
        ? mobileNumber
        : `+91${mobileNumber}`;
      await requestOtp({ mobileNumber: formattedNumber });
      setStep("OTP");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || otp.length < 6) {
      setError("Please enter a valid 6-digit OTP");
      return;
    }

    setError("");
    try {
      const formattedNumber = mobileNumber.startsWith("+91")
        ? mobileNumber
        : `+91${mobileNumber}`;
      await verifyOtp({ mobileNumber: formattedNumber, otp, role });
      onLoginSuccess();
    } catch (err: any) {
      setError(err.response?.data?.message || "Invalid OTP");
    }
  };

  const loading = isRequestingOtp || isVerifyingOtp;

  return (
    <StyledKeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#121212]"
    >
      <StyledScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          padding: 20,
        }}
      >
        <StyledView className="items-center mb-10">
          <StyledText
            variant="displaySmall"
            className="text-4xl font-bold text-[#FF5231]"
          >
            Pickfoo
          </StyledText>
          <StyledText variant="titleMedium" className="text-[#BBBBBB] text-lg">
            {role === "VENDOR"
              ? "Partner Login"
              : role === "DELIVERY"
                ? "Delivery Partner"
                : "Welcome to Pickfoo"}
          </StyledText>
        </StyledView>

        <StyledView className="w-full">
          {step === "MOBILE" ? (
            <>
              <StyledTextInput
                label="Mobile Number"
                value={mobileNumber}
                onChangeText={setMobileNumber}
                keyboardType="phone-pad"
                mode="outlined"
                placeholder="Enter 10 digit number"
                className="mb-4 bg-[#1E1E1E]"
                left={<TextInput.Affix text="+91 " />}
                disabled={loading}
              />
              <StyledButton
                mode="contained"
                onPress={handleRequestOtp}
                className="mt-2 py-1.5 bg-[#FF5231]"
                loading={isRequestingOtp}
                disabled={loading}
              >
                Get OTP
              </StyledButton>
            </>
          ) : (
            <>
              <StyledText className="text-[#BBBBBB] mb-4 text-center">
                OTP sent to +91 {mobileNumber}
              </StyledText>
              <StyledTextInput
                label="Enter OTP"
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                mode="outlined"
                maxLength={6}
                className="mb-4 bg-[#1E1E1E]"
                disabled={loading}
              />
              <StyledButton
                mode="contained"
                onPress={handleVerifyOtp}
                className="mt-2 py-1.5 bg-[#FF5231]"
                loading={isVerifyingOtp}
                disabled={loading}
              >
                Verify & Login
              </StyledButton>
              <StyledButton
                mode="text"
                onPress={() => setStep("MOBILE")}
                disabled={loading}
              >
                Change Number
              </StyledButton>
            </>
          )}
        </StyledView>

        <Snackbar
          visible={!!error}
          onDismiss={() => setError("")}
          action={{
            label: "OK",
            onPress: () => setError(""),
          }}
        >
          {error}
        </Snackbar>
      </StyledScrollView>
    </StyledKeyboardAvoidingView>
  );
};
