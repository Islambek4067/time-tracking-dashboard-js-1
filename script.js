const boxes = document.querySelectorAll('.box')
const weekly = document.querySelector('.weekly')
const monthly = document.querySelector('.monthly')
const daily = document.querySelector('.daily')
const Information = async () => {
  const response = await fetch('./data.json')
  const data = await response.json()
  

  daily.addEventListener('click', ()=>{
    for(let i =0; i<boxes.length; i++){
    boxes[i].innerHTML = `<div class="h-[75%] bg-blue-950 w-full rounded-xl flex flex-col gap-2 p-5">
        <div class="flex justify-between items-center ">
          <h1 class="text-lg font-bold">${data[i].title}</h1>
          <img src="images/icon-ellipsis.svg" alt="">
        </div>
        <p class="text-5xl"><span>${data[i].timeframes.daily.current}</span>hrs</p>
        <p>Last week - <span>${data[i].timeframes.daily.previous}</span>hrs</p>
      </div>`
  }

  })
  for(let i =0; i<boxes.length; i++){
    boxes[i].innerHTML = `<div class="h-[75%] bg-blue-950 w-full rounded-xl flex flex-col gap-2 p-5">
        <div class="flex justify-between items-center ">
          <h1 class="text-lg font-bold">${data[i].title}</h1>
          <img src="images/icon-ellipsis.svg" alt="">
        </div>
        <p class="text-5xl"><span>${data[i].timeframes.daily.current}</span>hrs</p>
        <p>Last week - <span>${data[i].timeframes.daily.previous}</span>hrs</p>
      </div>`
  }

  weekly.addEventListener('click', ()=>{
    for(let i =0; i<boxes.length; i++){
    boxes[i].innerHTML = `<div class="h-[75%] bg-blue-950 w-full rounded-xl flex flex-col gap-2 p-5">
        <div class="flex justify-between items-center ">
          <h1 class="text-lg font-bold">${data[i].title}</h1>
          <img src="images/icon-ellipsis.svg" alt="">
        </div>
        <p class="text-5xl"><span>${data[i].timeframes.weekly.current}</span>hrs</p>
        <p>Last week - <span>${data[i].timeframes.weekly.previous}</span>hrs</p>
      </div>`
  }

  });
  monthly.addEventListener('click', ()=>{
    for(let i =0; i<boxes.length; i++){
    boxes[i].innerHTML = `<div class="h-[75%] bg-blue-950 w-full rounded-xl flex flex-col gap-2 p-5">
        <div class="flex justify-between items-center ">
          <h1 class="text-lg font-bold">${data[i].title}</h1>
          <img src="images/icon-ellipsis.svg" alt="">
        </div>
        <p class="text-5xl"><span>${data[i].timeframes.monthly.current}</span>hrs</p>
        <p>Last week - <span>${data[i].timeframes.monthly.previous}</span>hrs</p>
      </div>`
  }
  })
  
}

Information()
