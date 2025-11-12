import { useState } from 'react';
import styles from './ObjectButton.module.css'; // Đổi tên cho ngắn



// 1. Destructure đúng props: "object" và "onClick"
//    (Bỏ "key" vì nó dùng cho React)
// Thêm prop 'isWinning' và 'object' đã có
function ObjectButton({ object, onClick, isWinning }) {
    
    const content = (object === 'X' || object === 'O') ? object : '';
    
    // Xây dựng class động
    const classList = [styles.button]; // Class cơ sở

    if (object === 'X') {
        classList.push(styles['x-button']);
    } else if (object === 'O') {
        classList.push(styles['o-button']);
    }

    // Yêu cầu #4: Thêm class 'winning' nếu isWinning là true
    if (isWinning) {
        classList.push(styles.winning);
    }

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