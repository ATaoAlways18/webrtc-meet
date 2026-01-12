// WebRTC Meet - User Interface Logic
// Handles all UI interactions and state management

import { initWebRTC } from './webrtc';

// Initialize UI components
export function initUI(meetingId) {
    // Set up meeting ID display
    document.getElementById('meetingId').value = meetingId;
    
    // Set up UI state
    document.getElementById('status').textContent = 'Ready to create or join a meeting';
    
    // Handle UI events
    document.getElementById('audioBtn').textContent = '🎤 Audio';
    document.getElementById('videoBtn').textContent = '📹 Video';
    
    // Set up status
    document.getElementById('status').classList.remove('active');
    
    // Set up UI for meeting creation
    document.getElementById('createBtn').disabled = false;
    document.getElementById('joinBtn').disabled = true;
}

// Update UI status
export function updateStatus(message, isActive = true) {
    const statusElement = document.getElementById('status');
    statusElement.textContent = message;
    statusElement.classList.toggle('active', isActive);
}