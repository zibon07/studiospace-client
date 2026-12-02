export type Studio = {
  _id: string;
  title: string;
  category: string;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  image: string;
  amenities: string[];
  overview: string;
  rating: number;
  ownerName: string;
  ownerEmail: string;
  createdAt: string;
   gallery?: string[];
  reviews?: Review[];
};

export type Booking = {
  _id: string;
  studioId: string;
  studioTitle: string;
  userEmail: string;
  date: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
};


export type Review = {
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
};