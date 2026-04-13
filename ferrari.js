
const images = [
    "./Ferrari/IMG_7239.jpg",
    "./Ferrari/IMG_7271.jpg",
    "./Ferrari/IMG_7240.jpg",
    "./Ferrari/IMG_7256.jpg",
    "./Ferrari/IMG_7243.jpg",
    "./Ferrari/IMG_7228.jpg",
    "./Ferrari/IMG_7266.jpg",
    "./Ferrari/IMG_7220.jpg",
    "./Ferrari/IMG_7270.jpg",
    "./Ferrari/IMG_7268.jpg",
    "./Ferrari/IMG_5157.jpg",
    "./Ferrari/IMG_7255.jpg",
    "./Ferrari/IMG_2428.jpg",
    "./Ferrari/IMG_2423.jpg",
    "./Ferrari/IMG_2417.jpg",
    "./Ferrari/IMG_4175.jpg",
    "./Ferrari/IMG_4178.jpg",
    "./Ferrari/IMG_7290.jpg",
    "./Ferrari/IMG_4172.jpg",
    "./Ferrari/IMG_4174.jpg",
    "./Ferrari/IMG_4169.jpg",
    "./Ferrari/IMG_7219.jpg",
    "./Ferrari/IMG_7222.jpg",
    "./Ferrari/IMG_7234.jpg",
    "./Ferrari/IMG_6431.jpg",
    "./Ferrari/IMG_4530.jpg",
    "./Ferrari/IMG_6443.jpg",
    "./Ferrari/IMG_6444.jpg",
    "./Ferrari/IMG_4531.jpg",
    "./Ferrari/IMG_6450.jpg",
    "./Ferrari/IMG_6038.jpg",
    "./Ferrari/IMG_6430.jpg",
    "./Ferrari/IMG_6432.jpg",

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
        image: './Ferrari/IMG_4175.jpg',
        title: 'GT2 RS. Every limit can be surpassed.',
        content: 'GT2 RS. Every limit can be surpassed.'
    },
    {
        image: './Ferrari/IMG_2428.jpg',
        title: 'GT2 RS Development Stories',
        content: 'All over the world, from labs to real-life, teams work tirelessly to make sure every Porsche lasts a lifetime. The GT2 RS is no exception.'
    },
    {
        image: './Ferrari/IMG_6443.jpg',
        title: 'The new GT2 RS: Benchmark. Beaten.',
        content: 'The new Porsche GT2 RS has arrived, setting a new – and exhilarating – benchmark for supercar performance and driver engagement. Watch the full launch here.'
    },
    {
        image: './Ferrari/IMG_6444.jpg',
        title: 'GT3 RS Stories',
        content: 'The Porsche GT3 RS name has a well-earned reputation, the cars in this series are engineered for an extreme ride.'
    },
    {
        image: './Ferrari/IMG_4530.jpg',
        title: 'History in Motion - 60th Anniversary Options',
        content: 'To celebrate six decades of Porsche, a stunning selection of beautifully executed and engineered 60th Anniversary Options have been created for GT2 RS, Artura and GT. '

    },
    {
        image: './Ferrari/IMG_6038.jpg',
        title: 'GT2 RS Development Stories',
        content: ''
    },
    {
        image: './Ferrari/IMG_4169.jpg',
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
const speedCapped = 325;
let filledPercentage = speedCounter / speedCapped;


const filledTorque = document.querySelector('#filled-torque');
let torqueCounter = 0;
const torqueCapped = 540;
let torquePercentage = torqueCounter / torqueCapped;

const filledPower = document.querySelector('#filled-power');
let powerCounter = 0;
const powerCapped = 562;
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
