//     //ani
//     button.onclick = () => {
//       button.parentNode.remove();
//       taskCount -= 1;
//       displayCount(taskCount);

//       if (taskCount === 0) {
//         fireConfetti();
//       }
//     };

//   });
//   //ani call
//   function fireConfetti() {
//     const duration = 2000;
//     const end = Date.now() + duration;

//     const interval = setInterval(() => {
//       if (Date.now() > end) {
//         return clearInterval(interval);
//       }

//       confetti({
//         particleCount: 5,
//         angle: 60,
//         spread: 55,
//         origin: { x: 0 },
//       });

//       confetti({
//         particleCount: 5,
//         angle: 120,
//         spread: 55,
//         origin: { x: 1 },
//       });
//     }, 200);
//   }

//   //end ani
