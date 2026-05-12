import { MOCK_PASSWORD, MOCK_USERNAME } from "../constants/mockCredentials";

/**
 * Validates mock login credentials
 * @param username
 * @param password
 * @returns boolean indicating if the provided credentials are valid
 */
export function validateMockLogin(username: string, password: string): boolean {
    return username === MOCK_USERNAME && password === MOCK_PASSWORD;
}