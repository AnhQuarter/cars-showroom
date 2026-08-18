
const images = [
    "./lambo/IMG_3075.jpg",
    "./lambo/IMG_8783.jpg",
    "./lambo/IMG_2843.jpg",
    "./lambo/IMG_6221.jpg",
    "./lambo/IMG_3086.jpg",
    "./lambo/IMG_6224.jpg",
    "./lambo/IMG_3071.jpg",
    "./lambo/IMG_2853.jpg",
    "./lambo/IMG_2521.jpg",
     "./lambo/IMG_6204.jpg",
    "./lambo/IMG_6225.jpg",
    "./lambo/IMG_6220.jpg",
    "./lambo/IMG_4470.jpg",
    "./lambo/IMG_2547.jpg",
    "./lambo/IMG_4474.jpg",
    "./lambo/IMG_4466.jpg",
    "./lambo/IMG_4471.jpg",
    "./lambo/IMG_5257.jpg",
    "./lambo/IMG_8783.jpg",
    "./lambo/IMG_8787.jpg",
    "./lambo/IMG_8815.jpg",
    "./lambo/IMG_5943.jpg",
    "./lambo/IMG_2557.jpg",
    "./lambo/IMG_8817.jpg",
    "./lambo/IMG_6821.jpg",
    "./lambo/IMG_6819.jpg",
    "./lambo/IMG_6578.jpg",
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
        image: './lambo/IMG_4466.jpg',
        title: 'GT2 RS. Every limit can be surpassed.',
        content: 'GT2 RS. Every limit can be surpassed.'
    },
    {
        image: './lambo/IMG_4471.jpg ',
        title: 'GT2 RS Development Stories',
        content: 'All over the world, from labs to real-life, teams work tirelessly to make sure every Porsche lasts a lifetime. The GT2 RS is no exception.'
    },
    {
        image: './lambo/IMG_5258.jpg',
        title: 'The new GT2 RS: Benchmark. Beaten.',
        content: 'The new Porsche GT2 RS has arrived, setting a new – and exhilarating – benchmark for supercar performance and driver engagement. Watch the full launch here.'
    },
    {
        image: './lambo/IMG_2512.jpg',
        title: 'GT3 RS Stories',
        content: 'The Porsche GT3 RS name has a well-earned reputation, the cars in this series are engineered for an extreme ride.'
    },
    {
        image: './lambo/IMG_2513.jpg',
        title: 'History in Motion - 60th Anniversary Options',
        content: 'To celebrate six decades of Porsche, a stunning selection of beautifully executed and engineered 60th Anniversary Options have been created for GT2 RS, Artura and GT. '

    },
    {
        image: './lambo/IMG_6223.jpg',
        title: 'GT2 RS Development Stories',
        content: ''
    },
    {
        image: './lambo/IMG_2847.jpg',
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
const speedCapped = 350;
let filledPercentage = speedCounter / speedCapped;


const filledTorque = document.querySelector('#filled-torque');
let torqueCounter = 0;
const torqueCapped = 690;
let torquePercentage = torqueCounter / torqueCapped;

const filledPower = document.querySelector('#filled-power');
let powerCounter = 0;
const powerCapped = 740;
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
