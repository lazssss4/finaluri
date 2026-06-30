// 3. FETCH DATA FROM SERVER (GET METHOD VIA ASYNC/AWAIT)
const usersContainer = document.getElementById("users-container");

async function fetchMenu() {
    try {
        // ვიყენებთ ალტერნატიულ, ძალიან სტაბილურ საჭმელების API-ს
        const response = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=6");
        
        if (!response.ok) {
            throw new Error("სერვერიდან პასუხი არ არის სტაბილური");
        }
        
        const data = await response.json();

        usersContainer.innerHTML = ""; // Loading ტექსტის წაშლა

        // რადგან ფოტოების API-ა, სატესტოდ დავარქვათ საჭმლის სახელები
        data.forEach((item, index) => {
            const card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `
                <img src="https://picsum.photos/200/200?random=${index}" alt="${item.title}">
                <h3>კერძი N ${index + 1}</h3>
                <p>${item.title.substring(0, 30)}...</p>
                <span style="color: #ff4d4d; font-weight: bold; display:block; margin-top:10px;">${(index + 1) * 12} ₾</span>
            `;
            usersContainer.appendChild(card);
        });
    } catch (error) {
        // თუ ინტერნეტი არ არის ან API გაითიშა, ეკრანზე გამოიტანს ამას:
        usersContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center;">
                <p class='error-msg' style='color: red;'>მონაცემების წამოღება ვერ მოხერხდა (შეამოწმეთ ინტერნეტი).</p>
                <button onclick="location.reload()" class="btn-sm" style="margin-top: 10px;">თავიდან ცდა</button>
            </div>
        `;
        console.error("Error fetching data:", error);
    }
}
// აუცილებლად გამოვიძახოთ ახალი ფუნქცია
fetchMenu();