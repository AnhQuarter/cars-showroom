const images = [
    "./bmw/IMG_4131.jpg",
    "./bmw/IMG_4549.jpg",
    "./bmw/IMG_7044.jpg",
    "./bmw/IMG_4130.jpg",
    "./bmw/IMG_4545.jpg",
    "./bmw/IMG_5638.jpg",
    "./bmw/IMG_4129.jpg",
    "./bmw/IMG_4543.jpg",
    "./bmw/IMG_5636.jpg",
    "./bmw/IMG_5246.jpg",
    "./bmw/IMG_5931.jpg",
    "./bmw/IMG_5242.jpg",
    "./bmw/IMG_5250.jpg",
    "./bmw/IMG_5252.jpg",
    "./bmw/IMG_5247.jpg",
    "./bmw/IMG_7047.jpg",
    "./bmw/IMG_5637.jpg",
    "./bmw/IMG_7048.jpg",
    "./bmw/IMG_6410.jpg",
    "./bmw/IMG_6346.jpg",
    "./bmw/IMG_6413.jpg",
    "./bmw/IMG_6330.jpg",
    "./bmw/IMG_6329.jpg",
    "./bmw/IMG_6399.jpg",
    "./bmw/IMG_6366.jpg",
    "./bmw/IMG_6351.jpg",
    "./bmw/IMG_6344.jpg",
    "./bmw/IMG_6332.jpg",
    "./bmw/IMG_6402.jpg",
    "./bmw/IMG_6328.jpg",
    "./bmw/IMG_7875.jpg",
    "./bmw/IMG_7896.jpg",
    "./bmw/IMG_7883.jpg",
    "./bmw/IMG_7898.jpg",
    "./bmw/IMG_7889.jpg",
    "./bmw/IMG_7888.jpg",
    "./bmw/IMG_7877.jpg",
    "./bmw/IMG_7887.jpg",
    "./bmw/IMG_7901.jpg",
    "./bmw/IMG_7903.jpg",
    "./bmw/IMG_7884.jpg",
    "./bmw/IMG_7885.jpg",
    "./bmw/IMG_7899.jpg",
    "./bmw/IMG_7886.jpg",
    "./bmw/IMG_7892.jpg",
];

const MCL_gallery = document.querySelector('#MCL');
const showcase = document.querySelector('#showcase img');

images.forEach(image => {
    const img = document.createElement('img');

    img.src = image;

    img.addEventListener('click', () => {
        console.log(image);
        showcase.src = image;
        console.log(showcase.getBoundingClientRect().top + window.scrollY);


        window.scrollTo({
            top: showcase.getBoundingClientRect().top + window.scrollY - 100,
            behavior: "smooth",
        })
    })

    const div = document.createElement('div');

    div.append(img);
    MCL_gallery.append(div);

})


const swiperWrapper = document.querySelector('.swiper-wrapper');

const storySlides = [
    {
        image: './Porsche/IMG_6688.jpg',
        title: 'GT2 RS. Every limit can be surpassed.',
        content: 'GT2 RS. Every limit can be surpassed.'
    },
    {
        image: './Porsche/IMG_6691.jpg',
        title: 'GT2 RS Development Stories',
        content: 'All over the world, from labs to real-life, teams work tirelessly to make sure every Porsche lasts a lifetime. The GT2 RS is no exception.'
    },
    {
        image: './Porsche/IMG_2684.jpg',
        title: 'The new GT2 RS: Benchmark. Beaten.',
        content: 'The new Porsche GT2 RS has arrived, setting a new – and exhilarating – benchmark for supercar performance and driver engagement. Watch the full launch here.'
    },
    {
        image: './Porsche/IMG_2989.jpeg',
        title: 'GT3 RS Stories',
        content: 'The Porsche GT3 RS name has a well-earned reputation, the cars in this series are engineered for an extreme ride.'
    },
    {
        image: './Porsche/IMG_3048.jpg',
        title: 'History in Motion - 60th Anniversary Options',
        content: 'To celebrate six decades of Porsche, a stunning selection of beautifully executed and engineered 60th Anniversary Options have been created for GT2 RS, Artura and GT. '

    },
    {
        image: './Porsche/IMG_2907.jpg',
        title: 'GT2 RS Development Stories',
        content: ''
    },
    {
        image: './Porsche/IMG_6690.jpg',
        title: 'GT2 RS Development Stories',
        content: ''
    },

];



storySlides.forEach(story => {
    const swiperSlide = `
        <div class="swiper-slide">
            <img src="${story.image}" alt="${story.title}">
            <h3>${story.title}</h3>
            <p>${story.content}</p>
            <a>Read more</a>
        </div> 
    `;

    swiperWrapper.innerHTML += swiperSlide;

})



const speedH1 = document.querySelector('#speed');
const torqueH1 = document.querySelector('#torque');
const powerH1 = document.querySelector('#power');


const filledSpeed = document.querySelector('#filled-speed');
let speedCounter = 0;
const speedCapped = 304;
let filledPercentage = speedCounter / speedCapped;


const filledTorque = document.querySelector('#filled-torque');
let torqueCounter = 0;
const torqueCapped = 650;
let torquePercentage = torqueCounter / torqueCapped;

const filledPower = document.querySelector('#filled-power');
let powerCounter = 0;
const powerCapped = 543;
let powerPercentage = powerCounter / powerCapped;


const observer = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const intervalId = setInterval(() => {
                    speedCounter++;
                    speedH1.textContent = speedCounter;

                    filledPercentage = speedCounter / speedCapped * 100;
                    filledSpeed.style.height = `${filledPercentage}%`;

                    if (speedCounter == speedCapped) {
                        clearInterval(intervalId);
                    }
                }, 2);



                const torqueInterval = setInterval(() => {
                    torqueCounter += 2;
                    torqueH1.textContent = torqueCounter

                    torquePercentage = torqueCounter / torqueCapped * 100;
                    filledTorque.style.height = `${torquePercentage}%`;

                    if (torqueCounter >= torqueCapped) {
                        clearInterval(torqueInterval);
                    }
                }, 1);


                const powerInterval = setInterval(() => {
                    powerCounter += 2;
                    powerH1.textContent = powerCounter

                    powerPercentage = powerCounter / powerCapped * 100;
                    filledPower.style.height = `${powerPercentage}%`;

                    if (powerCounter >= powerCapped) {
                        clearInterval(powerInterval);
                    }
                }, 1);

                observer.unobserve(entry.target)

            }

        }
        )
    }, {
    threshold: 0.7,
});


const specificationDiv = document.querySelector('#specs');
observer.observe(specificationDiv);

