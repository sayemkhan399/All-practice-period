// let p_icon_1 = document.getElementById("p-icon-1");
// let p_icon_2 = document.getElementById("p-icon-2");
// let p_icon_3 = document.getElementById("p-icon-3");
// let p_icon_4 = document.getElementById("p-icon-4");

// let m_icon_1 = document.getElementById("m-icon-1");
// let m_icon_2 = document.getElementById("m-icon-2");
// let m_icon_3 = document.getElementById("m-icon-3");
// let m_icon_4 = document.getElementById("m-icon-4");

// let text_1 = document.getElementById("card-1");
// let text_2 = document.getElementById("card-2");
// let text_3 = document.getElementById("card-3");
// let text_4 = document.getElementById("card-4");

// let c_title1 = document.getElementById("card-title-1");
// let c_title2 = document.getElementById("card-title-2");
// let c_title3 = document.getElementById("card-title-3");
// let c_title4 = document.getElementById("card-title-4");

// c_title1.addEventListener("click", () => {
//   if (text_1.style.display === "none") {
//     p_icon_1.style.display = "none";
//     m_icon_1.style.display = "block";
//     text_1.style.display = "block";
//     c_title1.style.backgroundColor = "#4E96E9";
//     c_title1.style.color = "white";
//     p_icon_2.style.display = "block";
//     m_icon_2.style.display = "none";
//     text_2.style.display = "none";
//     c_title2.style.backgroundColor = "white";
//     c_title2.style.color = "#616161";
//     p_icon_3.style.display = "block";
//     m_icon_3.style.display = "none";
//     text_3.style.display = "none";
//     c_title3.style.backgroundColor = "white";
//     c_title3.style.color = "#616161";
//     p_icon_4.style.display = "block";
//     m_icon_4.style.display = "none";
//     text_4.style.display = "none";
//     c_title4.style.backgroundColor = "white";
//     c_title4.style.color = "#616161";
//   } else {
//     p_icon_1.style.display = "block";
//     m_icon_1.style.display = "none";
//     text_1.style.display = "none";
//     c_title1.style.backgroundColor = "white";
//     c_title1.style.color = "#616161";
//   }
// });
// c_title2.addEventListener("click", () => {
//   if (text_2.style.display === "none") {
//     p_icon_2.style.display = "none";
//     m_icon_2.style.display = "block";
//     text_2.style.display = "block";
//     c_title2.style.backgroundColor = "#4E96E9";
//     c_title2.style.color = "white";
//     p_icon_1.style.display = "block";
//     m_icon_1.style.display = "none";
//     text_1.style.display = "none";
//     c_title1.style.backgroundColor = "white";
//     c_title1.style.color = "#616161";
//     p_icon_3.style.display = "block";
//     m_icon_3.style.display = "none";
//     text_3.style.display = "none";
//     c_title3.style.backgroundColor = "white";
//     c_title3.style.color = "#616161";
//     p_icon_4.style.display = "block";
//     m_icon_4.style.display = "none";
//     text_4.style.display = "none";
//     c_title4.style.backgroundColor = "white";
//     c_title4.style.color = "#616161";
//   } else {
//     p_icon_2.style.display = "block";
//     m_icon_2.style.display = "none";
//     text_2.style.display = "none";
//     c_title2.style.backgroundColor = "white";
//     c_title2.style.color = "#616161";
//   }
// });
// c_title3.addEventListener("click", () => {
//   if (text_3.style.display === "none") {
//     p_icon_3.style.display = "none";
//     m_icon_3.style.display = "block";
//     text_3.style.display = "block";
//     c_title3.style.backgroundColor = "#4E96E9";
//     c_title3.style.color = "white";
//     p_icon_1.style.display = "block";
//     m_icon_1.style.display = "none";
//     text_1.style.display = "none";
//     c_title1.style.backgroundColor = "white";
//     c_title1.style.color = "#616161";
//     p_icon_2.style.display = "block";
//     m_icon_2.style.display = "none";
//     text_2.style.display = "none";
//     c_title2.style.backgroundColor = "white";
//     c_title2.style.color = "#616161";
//     p_icon_4.style.display = "block";
//     m_icon_4.style.display = "none";
//     text_4.style.display = "none";
//     c_title4.style.backgroundColor = "white";
//     c_title4.style.color = "#616161";
//   } else {
//     p_icon_3.style.display = "block";
//     m_icon_3.style.display = "none";
//     text_3.style.display = "none";
//     c_title3.style.backgroundColor = "white";
//     c_title3.style.color = "#616161";
//   }
// });
// c_title4.addEventListener("click", () => {
//   if (text_4.style.display === "none") {
//     p_icon_4.style.display = "none";
//     m_icon_4.style.display = "block";
//     text_4.style.display = "block";
//     c_title4.style.backgroundColor = "#4E96E9";
//     c_title4.style.color = "white";
//     p_icon_1.style.display = "block";
//     m_icon_1.style.display = "none";
//     text_1.style.display = "none";
//     c_title1.style.backgroundColor = "white";
//     c_title1.style.color = "#616161";
//     p_icon_2.style.display = "block";
//     m_icon_2.style.display = "none";
//     text_2.style.display = "none";
//     c_title2.style.backgroundColor = "white";
//     c_title2.style.color = "#616161";
//     p_icon_3.style.display = "block";
//     m_icon_3.style.display = "none";
//     text_3.style.display = "none";
//     c_title3.style.backgroundColor = "white";
//     c_title3.style.color = "#616161";
//   } else {
//     p_icon_4.style.display = "block";
//     m_icon_4.style.display = "none";
//     text_4.style.display = "none";
//     c_title4.style.backgroundColor = "white";
//     c_title4.style.color = "#616161";
//   }
// });
const icons = [
    { p: "p-icon-1", m: "m-icon-1", text: "card-1", title: "card-title-1" },
    { p: "p-icon-2", m: "m-icon-2", text: "card-2", title: "card-title-2" },
    { p: "p-icon-3", m: "m-icon-3", text: "card-3", title: "card-title-3" },
    { p: "p-icon-4", m: "m-icon-4", text: "card-4", title: "card-title-4" },
  ];
  
  icons.forEach(({ p, m, text, title }, index) => {
    const pIcon = document.getElementById(p);
    const mIcon = document.getElementById(m);
    const textEl = document.getElementById(text);
    const titleEl = document.getElementById(title);
  
    textEl.classList.add("hidden");
  
    titleEl.addEventListener("click", () => {
      let isHidden = textEl.classList.contains("hidden");
  
      icons.forEach(({ p, m, text, title }, i) => {
        const pIconOther = document.getElementById(p);
        const mIconOther = document.getElementById(m);
        const textElOther = document.getElementById(text);
        const titleElOther = document.getElementById(title);
  
        if (i === index && isHidden) {
          pIconOther.classList.add("hidden");
          mIconOther.classList.remove("hidden");
          textElOther.classList.remove("hidden");
          titleElOther.classList.add("active");
        } else {
          pIconOther.classList.remove("hidden");
          mIconOther.classList.add("hidden");
          textElOther.classList.add("hidden");
          titleElOther.classList.remove("active");
        }
      });
    });
  });
  