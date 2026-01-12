// WebRTC Meet - Core Application Logic
// This is the foundation of our project, built for professional quality

import { initWebRTC } from './webrtc';
import { initUI } from './ui';
import { generateMeetingId } from './utils';

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    // Generate a unique meeting ID
    const meetingId = generateMeetingId();
    document.getElementById('meetingId').value = meetingId;
    
    // Initialize UI
    initUI(meetingId);
    
    // Initialize WebRTC
    initWebRTC(meetingId);
    
    console.log('WebRTC Meet initialized successfully!');
    console.log('Project structure: https://github.com/your-username/webrtc-meet');
});