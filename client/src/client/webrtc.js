// WebRTC Meet - WebRTC Implementation
// Handles all WebRTC connections, signaling, and media streams

import { createPeerConnection, addRemoteStream, sendOffer, sendAnswer, sendIceCandidate } from './webrtcUtils';

// Global variables
let meetingId = '';
let peerConnection = null;
let localStream = null;
let isAudioEnabled = true;
let isVideoEnabled = true;
let participants = {};

// Initialize WebRTC
export function initWebRTC(meetingIdParam) {
    meetingId = meetingIdParam;
    
    // Initialize signaling connection
    const signaling = new WebSocket(`wss://webrtc-meet-signaling-server.example.com?meetingId=${meetingId}`);
    
    signaling.onopen = () => {
        console.log('Signaling connection established');
        // Join the meeting
        signaling.send(JSON.stringify({ type: 'join', meetingId }));
    };
    
    signaling.onmessage = (event) => {
        const data = JSON.parse(event.data);
        
        switch (data.type) {
            case 'offer':
                handleOffer(data.offer, data.senderId);
                break;
            case 'answer':
                handleAnswer(data.answer);
                break;
            case 'candidate':
                handleIceCandidate(data.candidate);
                break;
            case 'participantJoined':
                handleParticipantJoined(data.participantId);
                break;
            case 'participantLeft':
                handleParticipantLeft(data.participantId);
                break;
        }
    };
    
    signaling.onerror = (error) => {
        console.error('Signaling error:', error);
        alert('Signaling connection error. Please try again.');
    };
    
    // Get local media stream
    getLocalMediaStream().then(stream => {
        localStream = stream;
        document.getElementById('localVideo').srcObject = stream;
    }).catch(error => {
        console.error('Error accessing media devices:', error);
        alert('Failed to access camera and microphone. Please check permissions.');
    });
    
    // Set up UI controls
    document.getElementById('audioBtn').addEventListener('click', toggleAudio);
    document.getElementById('videoBtn').addEventListener('click', toggleVideo);
    document.getElementById('createBtn').addEventListener('click', () => {
        document.getElementById('status').classList.add('active');
        document.getElementById('status').textContent = 'Meeting created!';
        document.getElementById('createBtn').disabled = true;
        document.getElementById('joinBtn').disabled = false;
    });
    
    document.getElementById('joinBtn').addEventListener('click', () => {
        const meetingId = document.getElementById('meetingId').value;
        if (meetingId) {
            signaling.send(JSON.stringify({ type: 'join', meetingId }));
            document.getElementById('status').classList.add('active');
            document.getElementById('status').textContent = 'Joining meeting...';
        } else {
            alert('Please enter a meeting ID');
        }
    });
}

// Get local media stream
function getLocalMediaStream() {
    return navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true
    });
}

// Toggle audio
function toggleAudio() {
    if (localStream) {
        const audioTracks = localStream.getAudioTracks();
        isAudioEnabled = !isAudioEnabled;
        
        audioTracks.forEach(track => {
            track.enabled = isAudioEnabled;
        });
        
        document.getElementById('audioBtn').textContent = isAudioEnabled ? '🎤 Audio' : '🔇 Audio';
        document.getElementById('audioBtn').classList.toggle('active', isAudioEnabled);
    }
}

// Toggle video
function toggleVideo() {
    if (localStream) {
        const videoTracks = localStream.getVideoTracks();
        isVideoEnabled = !isVideoEnabled;
        
        videoTracks.forEach(track => {
            track.enabled = isVideoEnabled;
        });
        
        document.getElementById('videoBtn').textContent = isVideoEnabled ? '📹 Video' : '🛑 Video';
        document.getElementById('videoBtn').classList.toggle('active', isVideoEnabled);
    }
}

// Handle offer from another participant
function handleOffer(offer, senderId) {
    if (!peerConnection) {
        peerConnection = createPeerConnection();
        peerConnection.ontrack = (event) => addRemoteStream(event.streams[0]);
    }
    
    peerConnection.setRemoteDescription(new RTCSessionDescription(offer))
        .then(() => {
            return peerConnection.createAnswer();
        })
        .then(answer => {
            return peerConnection.setLocalDescription(answer);
        })
        .then(() => {
            sendAnswer(peerConnection.localDescription, senderId);
        })
        .catch(error => console.error('Error handling offer:', error));
}

// Handle answer
function handleAnswer(answer) {
    if (peerConnection) {
        peerConnection.setRemoteDescription(new RTCSessionDescription(answer))
            .catch(error => console.error('Error setting remote description:', error));
    }
}

// Handle ICE candidate
function handleIceCandidate(candidate) {
    if (peerConnection && candidate) {
        peerConnection.addIceCandidate(new RTCIceCandidate(candidate))
            .catch(error => console.error('Error adding ICE candidate:', error));
    }
}

// Handle participant joined
function handleParticipantJoined(participantId) {
    participants[participantId] = true;
    updateParticipantsList();
}

// Handle participant left
function handleParticipantLeft(participantId) {
    delete participants[participantId];
    updateParticipantsList();
}

// Update participants list
function updateParticipantsList() {
    const participantsContainer = document.getElementById('participants');
    participantsContainer.innerHTML = '';
    
    Object.keys(participants).forEach(id => {
        const participant = document.createElement('div');
        participant.className = 'participant';
        participant.textContent = id.charAt(0).toUpperCase();
        participantsContainer.appendChild(participant);
    });
}