
import React, { useEffect, useRef, useState } from "react";


function DiceFace3D({ value, angleX, angleY }) {
  // Dice dot positions for 1-6
  const dotMap = {
    1: [[1, 1]],
    2: [[0, 0], [2, 2]],
    3: [[0, 0], [1, 1], [2, 2]],
    4: [[0, 0], [0, 2], [2, 0], [2, 2]],
    5: [[0, 0], [0, 2], [1, 1], [2, 0], [2, 2]],
    6: [[0, 0], [0, 2], [1, 0], [1, 2], [2, 0], [2, 2]]
  };

  // Each face of the cube
  const faces = [
    { value: 1, style: { transform: "rotateY(0deg) translateZ(50px)" } }, // front
    { value: 2, style: { transform: "rotateY(180deg) translateZ(50px)" } }, // back
    { value: 3, style: { transform: "rotateY(90deg) translateZ(50px)" } }, // right
    { value: 4, style: { transform: "rotateY(-90deg) translateZ(50px)" } }, // left
    { value: 5, style: { transform: "rotateX(90deg) translateZ(50px)" } }, // top
    { value: 6, style: { transform: "rotateX(-90deg) translateZ(50px)" } } // bottom
  ];

  return (
    <div
      style={{
        width: 100,
        height: 100,
        perspective: 400,
        margin: "40px auto"
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformStyle: "preserve-3d",
          transform: `rotateX(${angleX}deg) rotateY(${angleY}deg)`,
          // transition: "transform 0.2s linear" ,
          transition: "transform 0.4s ease-in-out"
        }}
      >
        {faces.map((face, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: "100px",
              height: "100px",
              background: "#fff",
              border: "6px solid #333",
              borderRadius: 16,
              boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
              display: "grid",
              gridTemplateRows: "repeat(3, 1fr)",
              gridTemplateColumns: "repeat(3, 1fr)",
              ...face.style
            }}
          >
            {[...Array(3)].map((_, row) =>
              [...Array(3)].map((_, col) => {
                const showDot = dotMap[face.value].some(([r, c]) => r === row && c === col);
                return (
                  <div
                    key={row + "-" + col}
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                  >
                    {showDot && (
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          background: "#333",
                          borderRadius: "50%"
                        }}
                      ></div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


export default function App() {
  const [angleX, setAngleX] = useState(0);
  const [angleY, setAngleY] = useState(0);
  const [dice, setDice] = useState(1);
  const lastDice = useRef(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setAngleX((prev) => (prev + 4) % 360);
      setAngleY((prev) => (prev + 6) % 360);
      // Change dice number every 60deg of Y rotation
      setDice((prevDice) => {
        if (angleY % 60 === 0) {
          let newDice = Math.floor(Math.random() * 6) + 1;
          while (newDice === lastDice.current) {
            newDice = Math.floor(Math.random() * 6) + 1;
          }
          lastDice.current = newDice;
          return newDice;
        }
        return prevDice;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [angleY]);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>3D Rotating Ludo Dice</h1>
      <DiceFace3D value={dice} angleX={angleX} angleY={angleY} />
    </div>
  );
}
