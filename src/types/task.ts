export interface Task {
  title: string;
  description: string;
  status: string;
}

export const sampleTasks: Task[] = [
  {
    title: 'Học ReactJS',
    description: 'Học cách sử dụng useState và useEffect',
    status: 'Đang làm',
  },
  {
    title: 'Đọc sách Clean Code',
    description: 'Hoàn thành chương 1 đến chương 3',
    status: 'Chưa làm',
  },
  {
    title: 'Viết blog kỹ thuật',
    description: 'Viết bài về React Hook',
    status: 'Hoàn thành',
  },
  {
    title: 'Tập gym',
    description: 'Chạy bộ 30 phút mỗi sáng',
    status: 'Chưa làm',
  },
  {
    title: 'Xem khóa học Next.js',
    description: 'Học phần Routing và Data Fetching',
    status: 'Đang làm',
  },
  {
    title: 'Làm bài tập toán',
    description: 'Giải đề thi thử',
    status: 'Đã hủy',
  },
  {
    title: 'Học tiếng Anh',
    description: 'Luyện nghe 15 phút mỗi ngày',
    status: 'Hoàn thành',
  },
  {
    title: 'Làm portfolio cá nhân',
    description: 'Dùng Tailwind CSS để thiết kế giao diện',
    status: 'Chưa làm',
  },
  {
    title: 'Dọn phòng',
    description: 'Lau nhà, sắp xếp bàn học',
    status: 'Hoàn thành',
  },
  {
    title: 'Chơi guitar',
    description: 'Luyện 3 bài cơ bản mới',
    status: 'Đang làm',
  },
];
