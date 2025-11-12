import { useState } from 'react';
import styles from './ObjectButton.module.css'; // Đổi tên cho ngắn



// 1. Destructure đúng props: "object" và "onClick"
//    (Bỏ "key" vì nó dùng cho React)
function ObjectButton({ object, onClick }) {
    
    const content = (object === 'X' || object === 'O') ? object : ' ';
    // Logic class mới:
    // 1. Luôn bắt đầu với CSS của class cơ sở
    const classList = [styles.button]; 

    // 2. Thêm class đặc biệt (dành cho X hoặc O) nếu cần
    if (object === 'X') {
        classList.push(styles['x-button']); // Hoặc styles.xButton
    } else if (object === 'O') {
        classList.push(styles['o-button']);
    }

    // 3. Nối các class lại
    const finalClassName = classList.join(' ');

    return (
        <button 
            className={finalClassName} 
            onClick={onClick}
        >
            {content}
        </button>
    );
}
export default ObjectButton;