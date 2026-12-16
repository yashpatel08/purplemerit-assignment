// Mock backend for the assignment. Replace with real API calls.
//   existing account : aanya@example.com / Secret@123
//   valid OTP        : 123456
//   taken username   : aanya
//   upload failure   : pick an image whose filename contains "fail" (fails once, retry succeeds)
export const EXISTING_EMAILS = ["aanya@example.com"];
export const checkPassword = (password: string) => password === "Secret@123";
export const checkOtp = (code: string) => code === "123456";

const TAKEN_USERNAMES = ["aanya"];
export const isUsernameTaken = (username: string) => TAKEN_USERNAMES.includes(username);

export async function uploadAvatar(fileName: string, attempt: number) {
    await new Promise((r) => setTimeout(r, 500));
    if (attempt === 1 && fileName.toLowerCase().includes("fail")) throw new Error("Upload failed");
}
