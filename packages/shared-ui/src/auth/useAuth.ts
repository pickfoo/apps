import { useMutation } from "@tanstack/react-query";
import { AuthService } from "./AuthService";
import { useAuthStore } from "./authStore";
import { OtpRequest, OtpVerifyRequest } from "@pickfoo/shared-types";

export const useAuthActions = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const logout = useAuthStore((state) => state.logout);

  const requestOtpMutation = useMutation({
    mutationFn: (data: OtpRequest) => AuthService.requestOtp(data),
  });

  const verifyOtpMutation = useMutation({
    mutationFn: (data: OtpVerifyRequest) => AuthService.verifyOtp(data),
    onSuccess: (data) => {
      setUser(data.user);
    },
  });

  return {
    requestOtp: requestOtpMutation.mutateAsync,
    isRequestingOtp: requestOtpMutation.isPending,
    verifyOtp: verifyOtpMutation.mutateAsync,
    isVerifyingOtp: verifyOtpMutation.isPending,
    logout,
  };
};
