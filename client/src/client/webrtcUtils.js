// WebRTC Meet - WebRTC Utilities
// Contains reusable WebRTC utility functions

// Create RTCPeerConnection
export function createPeerConnection() {
    const config = {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'turn:turn.example.com:3478', username: 'username', credential: 'password' }
        ]
    };
    
    const peerConnection = new RTCPeerConnection(config);
    
    // Add local stream to peer connection
    if (localStream) {
        localStream.getTracks().forEach(track => {
            peerConnection.addTrack(track, localStream);
        });
    }
    
    return peerConnection;
}

// Add remote stream to video element
export function addRemoteStream(stream) {
    document.getElementById('remoteVideo').srcObject = stream;
}

// Send offer to remote peer
export function sendOffer(offer, recipientId) {
    // In a real app, this would send to signaling server
    console.log('Sending offer to', recipientId);
    // signaling.send(JSON.stringify({ type: 'offer', offer, recipientId }));
}

// Send answer to remote peer
export function sendAnswer(answer, recipientId) {
    // In a real app, this would send to signaling server
    console.log('Sending answer to', recipientId);
    // signaling.send(JSON.stringify({ type: 'answer', answer, recipientId }));
}

// Send ICE candidate to remote peer
export function sendIceCandidate(candidate, recipientId) {
    // In a real app, this would send to signaling server
    console.log('Sending ICE candidate to', recipientId);
    // signaling.send(JSON.stringify({ type: 'candidate', candidate, recipientId }));
}