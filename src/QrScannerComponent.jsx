import React, { useRef, useState, useEffect } from 'react';
import QrScanner from 'qr-scanner';
import { db } from './firebase-config';
import { doc, getDoc, updateDoc } from 'firebase/firestore';

const QrScannerComponent = () => {
  const videoRef = useRef(null);
  const scannerRef = useRef(null);
  const [message, setMessage] = useState('Click "Scan QR Code" to start scanning.');
  const [isScanning, setIsScanning] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [currentTicketId, setCurrentTicketId] = useState(null);

  useEffect(() => {
    if (!isScanning) {
      if (scannerRef.current) {
        scannerRef.current.stop();
        scannerRef.current = null;
      }
      return;
    }

    const qrScanner = new QrScanner(
      videoRef.current,
      result => {
        const ticketId = result.data;
        if (ticketId) {
          setMessage(`QR Code detected: ${ticketId}`);
          checkTicket(ticketId);
        } else {
          setMessage('No QR code detected. Please try again.');
        }
      },
      {
        highlightScanRegion: true,
        highlightCodeOutline: true
      }
    );
    scannerRef.current = qrScanner;

    qrScanner.start()
      .then(() => setMessage('Scanning...'))
      .catch(err => {
        console.error('Error starting QR scanner:', err);
        setMessage('Error accessing camera. Please check permissions and camera availability.');
      });

    return () => {
      qrScanner.stop();
      scannerRef.current = null;
    };
  }, [isScanning]);

  const checkTicket = async (ticketId) => {
    try {
      const ticketRef = doc(db, 'ticketIds', ticketId);
      const docSnap = await getDoc(ticketRef);

      if (docSnap.exists()) {
        const ticketData = docSnap.data();
        if (!ticketData.used) {
          setCurrentTicketId(ticketId);
          setShowModal(true);
          setMessage('Ticket Valid');
        } else {
          setMessage('Ticket Invalid');
        }
      } else {
        setMessage('Ticket Invalid');
      }
    } catch (error) {
      console.error('Error checking ticket:', error);
      setMessage('Error checking ticket');
    }
  };

  const handleMarkAsUsed = async () => {
    try {
      const ticketRef = doc(db, 'ticketIds', currentTicketId);
      await updateDoc(ticketRef, { used: true });
      setShowModal(false);
      setMessage('Ticket marked as used.');
    } catch (error) {
      console.error('Error updating ticket:', error);
      setMessage('Error marking ticket as used.');
    }
  };

  const handleScanClick = () => {
    setIsScanning(true);
    setMessage('Initializing camera...');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black relative overflow-hidden p-6">
      {/* Background logo */}
      

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center z-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">
          QR Code Scanner
        </h1>
        <button
          onClick={handleScanClick}
          disabled={isScanning}
          className="bg-black text-white px-8 py-4 rounded-lg shadow-md hover:bg-gray-800 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed w-full mb-6"
        >
          {isScanning ? 'Scanning...' : 'Scan QR Code'}
        </button>
        <div className="mt-4 text-lg font-semibold text-gray-700">
          {message}
        </div>
      </div>

      {/* Video Section */}
      {isScanning && (
        <div className="relative w-full max-w-[600px] mt-8 rounded-xl overflow-hidden shadow-2xl z-10">
          <video
            ref={videoRef}
            className="w-full h-auto rounded-xl"
            autoPlay
            playsInline
            muted
          />
          <div className="absolute inset-0 border-4 border-gray-300 rounded-xl shadow-[inset_0_0_30px_rgba(255,255,255,0.3)] animate-pulse" />
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-6 py-3 rounded-lg text-sm font-medium">
            Camera is active, please show the QR code
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-8 text-center w-80">
            <div className="text-green-600 text-4xl mb-2">✔</div>
            <h2 className="text-xl font-bold mb-4">Ticket Valid</h2>
            <p className="text-gray-700 mb-4">
              Do you want to mark this ticket as used?
            </p>
            <button
              onClick={handleMarkAsUsed}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition"
            >
              Mark as Used
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default QrScannerComponent;
