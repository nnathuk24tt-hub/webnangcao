import User from "./user";
import avatar1 from "../assets/3gautruc.jpg";
import avatar2 from "../assets/2canhcut.jpg";
import avatar3 from "../assets/1cho.jpg";
import avatar4 from "../assets/4tinhtinh.jpg";
import avatar5 from "../assets/7khi.jpg";
import avatar6 from "../assets/6lon.jpg";
import avatar7 from "../assets/5soc.jpg";
import avatar8 from "../assets/8voi.jpg";
import avatar9 from "../assets/9bo.jpg";

function UserList() {
  const users = [
    {
      name: "Hà Thị Hồng Nhung",
      dvi: "Phòng Kế toán",
      avatar: avatar7,
    },
    {
      name: "Nguyễn Nữ Anh Thư",
      dvi: "Phòng Chăm sóc khách hàng",
      avatar: avatar3,
    },
    {
      name: "Nguyễn Thảo Uyên",
      dvi: "Phòng Thiết Kế",
      avatar: avatar1,
    },
    {
      name: "Lưu Thị Ngọc Lành",
      dvi: "Phòng Nhân sự",
      avatar: avatar2,
    },
    {
      name: "Hà Huy Hoàng",
      dvi: "Phòng Hành chính",
      avatar: avatar4,
    },
    {
      name: "Phạm Tạ Quốc Thịnh",
      dvi: "Phòng Kỹ Thuật",
      avatar: avatar6,
    },
    {
      name: "Phan Thanh Thành",
      dvi: "Phòng IT",
      avatar: avatar5,
    },
    {
      name: "Trần Anh Tuấn",
      dvi: "Phòng Giám đốc",
      avatar: avatar8,
    },
    {
      name: "Trần Đức Thương",
      dvi: "Phòng Thư ký",
      avatar: avatar9,
    },

  ];
  return (
    <div className="userlist">
      {users.map((user) => (
        <User
          avatar={user.avatar}
          name={user.name}
          dvi={user.dvi}
        />
      ))}
    </div>
  );
}

export default UserList;