export const validatePassword = (password, confirmPassword = null) => {
    if (!password) return "Password is required.";

    // Check length
    if (password.length < 8 || password.length > 16) {
        return "Password must be between 8 and 16 characters.";
    }

    // Check for at least one uppercase letter
    if (!/[A-Z]/.test(password)) {
        return "Password must contain at least one uppercase letter.";
    }

    // Check for at least one lowercase letter
    if (!/[a-z]/.test(password)) {
        return "Password must contain at least one lowercase letter.";
    }

    // Check for at least one digit
    if (!/\d/.test(password)) {
        return "Password must contain at least one digit.";
    }

    // Check for at least one special character
    if (!/[@$!%*?&]/.test(password)) {
        return "Password must contain at least one special character (@, $, !, %, *, ?, &).";
    }

    // Check if passwords match
    if (confirmPassword !== null && password !== confirmPassword) {
        return "Password and Confirm Password do not match.";
    }
    
    return null; 
};