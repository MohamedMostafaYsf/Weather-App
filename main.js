const url = 'http://api.weatherapi.com/v1/current.json?key=6c1c20c0270c4d718b0154214250105&q=CAIRO&aqi=no';
const cardItemContainer = document.getElementById('card-item');

function displayCard(city,temp,time) {
    const cardItemContainer = document.getElementById('card-item');
  
    const cardHTML = `
                <div class="card" style="width: 18rem">
            <div
              class="px-2 py-3 card-head d-flex justify-content-between border-bottom align-items-center"
            >
              <p class="m-0 text-white-50">Date: ${time}</p>
            </div>
            <div class="card-body px-3 py-5">
              <h5 class="fs-1 text-white card-title">${city}</h5>
              <p class="ms-1 card-text text-white temp">${temp} C</p>
            </div>
            <div class="card-end p-2">
              <a href="#" class="link-info text-decoration-none ms-1 me-3"
                >Status</a
              >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="50"
                height="50"
                fill="white"
                class="bi bi-cloud-fill"
                viewBox="0 0 16 16"
              >
                <path
                  d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383"
                />
              </svg>
            </div>
          </div>
    `;
  
    cardItemContainer.innerHTML += cardHTML; 
  }
  
  async function getWeatherData() {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      const city = data.location.name
      const temp = data.current.temp_c
      const time = data.current.last_updated


      displayCard(city,temp,time);
  
    } catch (error) {
      console.error('Fetch error:', error);
    }
  }

getWeatherData();


  