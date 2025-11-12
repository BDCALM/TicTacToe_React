import GameBoardStyle from './GameBoard.module.css'
import ObjectButton from '../ButtonComponent/ObjectButton.jsx' // './' = lấy file từ thư mục hiện tại
import { useState } from "react"
import calculateWinner from '../../utils/GameLogic.js'


export default function GameBoard({size = 3}){
    //Set up the size of Game board with default size is 3x3
    // 2. Kích thước và state của bàn cờ
    const sizeCheck = (size < 3) ? 3 : size;
    const boardSize = (sizeCheck * sizeCheck);
    const [board, setBoard] = useState(Array(boardSize).fill(null));
     // State để theo dõi lượt đi
     //True = X next, False = O next
     //Mỗi click sẽ thay đổi lượt
    const [isXNext, setIsXNext] = useState(true);

    // 3. Hàm xử lý khi một ô được click
    function handleClick(index) {
        // Nếu ô đã được click, hoặc game đã kết thúc -> không làm gì cả
        if (board[index]) {
            return;
        }
        // Tạo một bản sao của mảng board - đảm bảo immutability)
        const newBoard = board.slice();
        
        // Cập nhật giá trị cho ô được click
        newBoard[index] = isXNext ? 'X' : 'O';
        
        // Cập nhật state
        setBoard(newBoard);
        // Đổi lượt
        setIsXNext(!isXNext);
        // Kiểm tra người thắng cuộc
        const winner = calculateWinner(newBoard, sizeCheck);
        if (winner) {
            alert( winner === "Draw" ? "It's a draw!" : `Player ${winner} wins!`);
        }
    }
    

    // 4. Render game board
    // Không cần hàm LineButtons.
    // Chúng ta "map" (ánh xạ) trực tiếp từ mảng state `board`
    // 2. Thêm prop 'style' để truyền biến 'size' vào CSS
    return (
        <div className={GameBoardStyle["game-board"]}
                style={{ 
                    '--grid-size': sizeCheck 
                }}
            >
            {/* Đây là tư duy của React:
              Biến đổi mảng `board` (dữ liệu) thành một mảng
              các component <ObjectButton> (giao diện)
            */}
            {board.map((value, index) => (
                <ObjectButton
                    // A. Bắt buộc phải có "key" khi lặp
                    key={index}
                    
                    // B. Truyền giá trị từ state vào button
                    // Nếu value là null (chưa ai đánh)
                    object={value || ''}
                    
                    // C. Truyền hàm xử lý click xuống cho con
                    onClick={() => handleClick(index)}
                />
            ))}
        </div>
    );
}
