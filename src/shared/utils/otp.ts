export const isOtpGoogleAuth = (otp: string) => {
  return /[0-9]{6,6}/.test(otp);
};
