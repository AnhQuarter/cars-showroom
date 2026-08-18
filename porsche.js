const images = [
    "./Porsche/IMG_7654.jpg",
    "./Porsche/IMG_7567.jpg",
    "./Porsche/IMG_7613.jpg",
    "./Porsche/IMG_7604.jpg",
    "./Porsche/IMG_7605.jpg",
    "./Porsche/IMG_7599.jpg",
    "./Porsche/IMG_7596.jpg",
    "./Porsche/IMG_7575.jpg",
    "./Porsche/IMG_7552.jpg",
    "./Porsche/IMG_7544.jpg",
    "./Porsche/IMG_7598.jpg",
    "./Porsche/IMG_7517.jpg",
    "./Porsche/IMG_7527.jpg",
    "./Porsche/IMG_7572.jpg",
    "./Porsche/IMG_7638.jpg",
    "./Porsche/IMG_7529.jpg",
    "./Porsche/IMG_7532.jpg",   
    "./Porsche/IMG_7618.jpg",
    "./Porsche/IMG_7652.jpg",
    "./Porsche/IMG_7540.jpg",
    "./Porsche/IMG_7537.jpg",
    "./Porsche/IMG_7525.jpg",
    "./Porsche/IMG_7568.jpg",
    "./Porsche/IMG_7534.jpg",
    "./Porsche/IMG_7608.jpg",
    "./Porsche/IMG_7518.jpg",
    "./Porsche/IMG_7539.jpg",
    "./Porsche/IMG_7555.jpg",
    "./Porsche/IMG_7657.jpg",
    "./Porsche/IMG_7553.jpg",
    "./Porsche/IMG_6688.jpg",
    "./Porsche/IMG_6689.jpg",
    "./Porsche/IMG_6690.jpg",
    "./Porsche/IMG_2683.jpg",
    "./Porsche/2rs.jpg",
    "./Porsche/IMG_6693.jpg",
    "./Porsche/IMG_6694.jpg",
    "./Porsche/IMG_2684.jpg",
    "./Porsche/IMG_6691.jpg",
    "./Porsche/IMG_2681.jpg",
    "./Porsche/IMG_3331.jpg",
    "./Porsche/IMG_3327.jpg",
    './Porsche/IMG_2990.jpg',
    './Porsche/IMG_3048.jpg',
    './Porsche/IMG_3020.jpg',
    './Porsche/IMG_3036.jpg',
    './Porsche/IMG_3018.jpeg',
    './Porsche/IMG_3034.jpg',
    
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
        image: './Porsche/IMG_2990.jpg',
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
const speedCapped = 340;
let filledPercentage = speedCounter / speedCapped;


const filledTorque = document.querySelector('#filled-torque');
let torqueCounter = 0;
const torqueCapped = 750;
let torquePercentage = torqueCounter / torqueCapped;

const filledPower = document.querySelector('#filled-power');
let powerCounter = 0;
const powerCapped = 700;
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














