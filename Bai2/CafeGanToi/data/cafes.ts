import type { Cafe } from '../types';

// Sample data (made up for teaching). lat/lng are around Cao Lanh so the map lesson has points nearby.
export const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6, price: '₫₫', tags: ['wifi', 'yên tĩnh'], lat: 10.4602, lng: 105.6331, desc: 'Quán nhỏ yên tĩnh, hợp ngồi học bài buổi sáng.', ratingCounts: [1, 2, 6, 20, 41] },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2, price: '₫', tags: ['wifi', 'mở khuya'], lat: 10.4651, lng: 105.6389, desc: 'Mở đến khuya, nhạc nhẹ, nhiều ổ cắm.', ratingCounts: [2, 4, 12, 24, 28] },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8, price: '₫₫₫', tags: ['yên tĩnh', 'sân vườn'], lat: 10.4558, lng: 105.6275, desc: 'Sân vườn rộng, cà phê rang xay tại chỗ.', ratingCounts: [0, 1, 3, 14, 52] },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4, price: '₫₫', tags: ['sân vườn', 'wifi'], lat: 10.4620, lng: 105.6410, desc: 'Nhiều ánh sáng, bánh ngọt làm trong ngày.', ratingCounts: [1, 3, 9, 25, 32] },
  { id: '5', name: 'Đêm Xanh', address: '9 Đường Đêm', rating: 4.1, price: '₫', tags: ['mở khuya'], lat: 10.4690, lng: 105.6352, desc: 'Cà phê đêm cho người làm ca khuya.', ratingCounts: [3, 5, 14, 22, 21] },
  { id: '6', name: 'Lá Trà House', address: '21 Đường Lá', rating: 4.5, price: '₫₫', tags: ['yên tĩnh', 'wifi'], lat: 10.4585, lng: 105.6362, desc: 'Chuyên trà và cà phê pha phin.', ratingCounts: [0, 2, 8, 26, 38] },
  { id: '7', name: 'Bến Sông', address: '3 Bến Sông', rating: 4.3, price: '₫₫', tags: ['sân vườn'], lat: 10.4533, lng: 105.6395, desc: 'Ngồi cạnh sông, gió mát buổi chiều.', ratingCounts: [1, 3, 10, 24, 30] },
  { id: '8', name: 'Phin Việt', address: '66 Đường Việt', rating: 4.0, price: '₫', tags: ['wifi', 'mở khuya'], lat: 10.4671, lng: 105.6298, desc: 'Giá mềm, phục vụ nhanh.', ratingCounts: [3, 6, 15, 21, 18] },
  { id: '9', name: 'Sách và Cà phê', address: '15 Đường Sách', rating: 4.7, price: '₫₫₫', tags: ['yên tĩnh', 'wifi'], lat: 10.4609, lng: 105.6287, desc: 'Có kệ sách, không gian đọc và làm việc.', ratingCounts: [0, 1, 4, 16, 47] },
  { id: '10', name: 'Hẻm Nhỏ', address: '2 Hẻm Nhỏ', rating: 3.9, price: '₫', tags: ['mở khuya'], lat: 10.4575, lng: 105.6440, desc: 'Quán trong hẻm, ít người biết.', ratingCounts: [4, 7, 16, 20, 15] },
];

// Tags used by the filter chips in lesson 5
export const TAGS: string[] = ['wifi', 'yên tĩnh', 'mở khuya', 'sân vườn'];
