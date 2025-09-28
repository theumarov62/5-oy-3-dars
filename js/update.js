const listEl = document.querySelector(".list");
const btnsElParent = document.getElementById("buttonsList");

export const updateUI = function (data) {
  listEl.innerHTML = "";

  data.forEach(({ title, body }) => {
    const liEl = document.createElement("li");

    const titleEl = document.createElement("h2");
    titleEl.textContent = title;
    titleEl.classList.add("text-xl", "font-semibold", "text-gray-800", "mb-2");

    const descEl = document.createElement("p");
    descEl.textContent = body;
    descEl.classList.add("text-gray-600", "leading-relaxed", "text-sm");

    liEl.append(titleEl, descEl);
    liEl.classList.add(
      "w-[500px]",
      "min-h-[140px]",
      "bg-white",
      "border",
      "border-gray-200",
      "rounded-2xl",
      "p-5",
      "shadow-sm",
      "hover:shadow-lg",
      "transition",
      "duration-300"
    );

    listEl.append(liEl);
  });

  listEl.classList.add(
    "flex",
    "flex-wrap",
    "gap-6",
    "items-start",
    "justify-center",
    "mt-12"
  );
};

export const updateButtons = function (data) {
  btnsElParent.innerHTML = "";

  const categories = [...new Set(data.map(({ category }) => category))];

  categories.forEach((category) => {
    const liEl = document.createElement("li");
    const buttonEl = document.createElement("button");

    buttonEl.type = "button";
    buttonEl.textContent = category;

    buttonEl.addEventListener("click", () => {
      updateUI(data.filter((obj) => obj.category === category));
    });

    buttonEl.classList.add(
      "px-6",
      "py-2",
      "text-white",
      "bg-gradient-to-r",
      "from-blue-500",
      "to-indigo-600",
      "rounded-xl",
      "shadow-md",
      "font-medium",
      "tracking-wide",
      "hover:from-blue-600",
      "hover:to-indigo-700",
      "active:scale-95",
      "transition",
      "duration-300",
      "ease-in-out",
      "cursor-pointer"
    );

    liEl.append(buttonEl);
    liEl.classList.add("list-none");

    btnsElParent.append(liEl);
  });

  btnsElParent.classList.add(
    "flex",
    "gap-4",
    "flex-wrap",
    "items-center",
    "justify-center",
    "mt-6"
  );
};
