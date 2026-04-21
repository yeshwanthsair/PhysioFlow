import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import { useAuth } from '../contexts/AuthContext';

export default function MeetingRoom() {
  const { roomId } = useParams();
  const { userData } = useAuth();
  const navigate = useNavigate();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!roomId || !userData || !containerRef.current) return;

    // TODO: Replace with real credentials from ZegoCloud Console
    const appID = parseInt(import.meta.env.VITE_ZEGO_APP_ID || "1234567890", 10);
    const serverSecret = import.meta.env.VITE_ZEGO_SERVER_SECRET || "dummysecret123dummysecret123dummyse";
    
    // Generate ZegoCloud Kit Token (for testing/demo purposes we do this client-side. In prod, do via backend)
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID, 
      serverSecret, 
      roomId, 
      userData.uid, 
      userData.displayName || "User"
    );

    // Create ZegoCloud instance
    const zp = ZegoUIKitPrebuilt.create(kitToken);
    
    zp.joinRoom({
      container: containerRef.current,
      sharedLinks: [
        {
          name: 'Personal link',
          url: window.location.protocol + '//' + window.location.host + window.location.pathname
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall, // 1-on-1 consultation
      },
      showPreJoinView: true,
      onLeaveRoom: () => {
        navigate('/dashboard/appointments');
      }
    });

  }, [roomId, userData, navigate]);

  return (
    <div className="flex flex-col h-screen w-full bg-slate-900 absolute top-0 left-0 z-50">
      <div className="absolute top-4 left-6 z-50">
        <h1 className="text-white font-bold text-xl drop-shadow-md">PhysioFlow Consultation</h1>
      </div>
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
}
