import React from 'react';
import QrScannerComponent from './QrScannerComponent';
import TicketManagerComponent from './TicketManagerComponent';
function App() {
  return (
    <div className="App">
      {/* <h1>QR Code Ticket Scanner</h1> */}
      <div className="fixed inset-0 flex items-center z-10 justify-center pointer-events-none opacity-60">
        <img src="https://i.postimg.cc/6qmXXrp1/CMDMNULOGO-removebg-preview.png" alt="Logo" className="w-1/2 max-w-md" />
      </div>
      <QrScannerComponent />
      <TicketManagerComponent />
    </div>
  );
}

export default App;