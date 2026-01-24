import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  getDocs,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Collection name for QR code records
const COLLECTION_NAME = 'qrRecords';

/**
 * Save a QR code generation record to Firestore
 * @param {string} userId - The user's unique ID
 * @param {string} text - The text/URL used to generate the QR code
 * @returns {Promise<string>} - The document ID of the created record
 */
export const saveQRRecord = async (userId, text) => {
  try {
    const docRef = await addDoc(collection(db, COLLECTION_NAME), {
      userId: userId,
      text: text,
      timestamp: serverTimestamp(),
      createdAt: new Date().toISOString() // Also store as ISO string for easier display
    });
    console.log('QR record saved with ID: ', docRef.id);
    return docRef.id;
  } catch (error) {
    console.error('Error saving QR record: ', error);
    throw error;
  }
};

/**
 * Get all QR code records for a specific user
 * @param {string} userId - The user's unique ID
 * @returns {Promise<Array>} - Array of QR code records
 */
export const getUserQRRecords = async (userId) => {
  try {
    // Try query with orderBy first (requires index)
    let q = query(
      collection(db, COLLECTION_NAME),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );
    
    let querySnapshot;
    try {
      querySnapshot = await getDocs(q);
    } catch (indexError) {
      // If index doesn't exist, try without orderBy and sort in memory
      if (indexError.code === 'failed-precondition' || indexError.message?.includes('index')) {
        console.warn('Index not found, fetching without orderBy and sorting in memory');
        q = query(
          collection(db, COLLECTION_NAME),
          where('userId', '==', userId)
        );
        querySnapshot = await getDocs(q);
      } else {
        throw indexError;
      }
    }
    
    const records = [];
    
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      records.push({
        id: doc.id,
        ...data
      });
    });
    
    // Sort in memory if we didn't use orderBy or if timestamps are inconsistent
    if (records.length > 0) {
      records.sort((a, b) => {
        // Try to get date from timestamp first (Firestore Timestamp)
        let dateA, dateB;
        
        if (a.timestamp && a.timestamp.toDate) {
          dateA = a.timestamp.toDate();
        } else if (a.createdAt) {
          dateA = new Date(a.createdAt);
        } else {
          dateA = new Date(0);
        }
        
        if (b.timestamp && b.timestamp.toDate) {
          dateB = b.timestamp.toDate();
        } else if (b.createdAt) {
          dateB = new Date(b.createdAt);
        } else {
          dateB = new Date(0);
        }
        
        return dateB - dateA; // Descending order (newest first)
      });
    }
    
    return records;
  } catch (error) {
    console.error('Error fetching QR records: ', error);
    
    // Provide more helpful error messages
    if (error.code === 'permission-denied') {
      throw new Error('Permission denied. Please check Firestore security rules.');
    } else if (error.code === 'failed-precondition') {
      throw new Error('Database index required. Please create the index in Firebase Console.');
    } else {
      throw new Error(error.message || 'Failed to load records. Please try again.');
    }
  }
};
