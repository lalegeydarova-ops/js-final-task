let name
let age
let subscription
let lastLogin

function validateAge(age) {
    if (typeof age !== 'string' && age > 0) {
      if (age >= 18) {
        console.log('Добро пожаловать');
      } else {
        console.log('Вы несовершеннолетний')
      }
    } else {
      console.log('Недопустимый возраст')
    }
}

const validateName = (name) => name !== "";

const validateSubscription = function(subscription) {
  if (subscription === "free") {
    console.log("Доступ только к бесплатному контенту");
  } else if (subscription === "basic") {
    console.log("Ограниченный доступ");
  } else if (subscription === "premium") {
    console.log("Полный доступ");
  } else {
    console.log("Неизвестный тип подписки");
  }
};

function getTimeOfDay(lastLogin) {
  if (typeof lastLogin !== 'number' || lastLogin < 0 || lastLogin > 24){
    return 'Некорректное время'
  }
  if (lastLogin >= 5 && lastLogin <= 11){
    return 'Утро'
  } else if (lastLogin >= 12 && lastLogin <= 17){
    return 'День'
  } else if (lastLogin >= 18 && lastLogin <= 21){
    return 'Вечер'
  }  else if ((lastLogin >= 22 && lastLogin <= 24) || (lastLogin > 0 && lastLogin <= 4)) {
    return 'Ночь'
  } 
    return 'Некорректное время'
  }

function getAccessLevel(subscription) {
  if (subscription === undefined){
    return 'Не указан уровень доступа'
  }
  
  if (typeof subscription !== 'string') {
    return 'Неверный формат подписки';
  }

  switch (subscription){
    case 'free':
      return "Доступ только к бесплатному контенту"
    case 'basic':
      return "Ограниченный доступ"
    case 'premium':
      return "Полный доступ" 
    default:
      return "Неизвестный тип подписки"
  }
}

let timeOfDay = getTimeOfDay(lastLogin);
let accessLevel = getAccessLevel(subscription);

function displayUserInfo(name, age, timeOfDay, accessLevel){
  console.log(`Привет ${name}! Вам ${age} лет. Сейчас ${timeOfDay}. Уровень доступа: ${accessLevel}.`)
}