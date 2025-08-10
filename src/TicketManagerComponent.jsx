import React, { useState, useEffect } from 'react';
import { db } from './firebase-config';
import { collection, onSnapshot, addDoc, updateDoc, doc,setDoc } from 'firebase/firestore';

const TicketManagerComponent = () => {
  const [tickets, setTickets] = useState([]);
  const [newTicketId, setNewTicketId] = useState('');

  useEffect(() => {
    const ticketCollection = collection(db, 'ticketIds');
    const unsubscribe = onSnapshot(ticketCollection, (snapshot) => {
      const ticketList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTickets(ticketList);
    });

    return () => unsubscribe();
  }, []);


  const handleAddTicket = async () => {
    if (!newTicketId) return;

    try {
      const ticketRef = doc(db, 'ticketIds', newTicketId); // Specify the document ID
      await setDoc(ticketRef, { used: false }); // Use setDoc to specify the document ID
      setNewTicketId('');
    //   alert('Ticket added successfully!');
    } catch (error) {
      console.error('Error adding ticket:', error);
    }
  };

  const handleToggleTicketState = async (ticketId, currentState) => {
    try {
      const ticketRef = doc(db, 'ticketIds', ticketId);
      await updateDoc(ticketRef, { used: !currentState });
    } catch (error) {
      console.error('Error updating ticket state:', error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black relative overflow-hidden p-6">

    <div className="z-[9] flex flex-col items-center justify-center min-h-screen bg-white text-black p-6">
      <div className="bg-white rounded-xl shadow-xl p-8 max-w-md w-full text-center z-50">
        <h1 className="text-4xl font-bold text-gray-800 mb-6">Ticket Manager</h1>
        <div className="mb-6">
          <input
            type="text"
            value={newTicketId}
            onChange={(e) => setNewTicketId(e.target.value)}
            placeholder="Enter new ticket ID"
            className="border p-2 rounded mr-2"
          />
          <button
            onClick={handleAddTicket}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Add Ticket
          </button>
        </div>
        <ul className="list-disc pl-5">
          {tickets.map(ticket => (
            <li key={ticket.id} className="mb-2">
              <span className="font-medium">{ticket.id}</span> - {ticket.used ? 'Used' : 'Unused'}
              <button
                onClick={() => handleToggleTicketState(ticket.id, ticket.used)}
                className="ml-4 bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition"
              >
                Toggle State
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </div>
  );
};

export default TicketManagerComponent;