// WebRTC Meet - Meeting ID Generator
// Generates a unique meeting ID for each session

export function generateMeetingId() {
    // Generate a unique meeting ID (in a real app, this would be more robust)
    return 'meet-' + Math.random().toString(36).substr(2, 9);
}