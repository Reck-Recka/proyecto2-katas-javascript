
const fruits = ["Strawberry", "Banana", "Orange", "Apple"];

const foodSchedule = [
  { name: "Heura", isVegan: true },
  { name: "Salmon", isVegan: false },
  { name: "Tofu", isVegan: true },
  { name: "Burger", isVegan: false },
  { name: "Rice", isVegan: true },
  { name: "Pasta", isVegan: true },
];

function menu(foodSchedule, fruits) {
    let fruitnum = 0;

    for (let i = 0; i < foodSchedule.length; i++) {
        if (foodSchedule[i].isVegan != true) {
            foodSchedule[i].name = fruits[fruitnum];
            foodSchedule[i].isVegan = true;
            fruitnum++;
        }
    }

    console.log(foodSchedule);
}

menu(foodSchedule, fruits);
