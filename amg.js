const images = [
    "./amg/IMG_3733.jpg",
    "./amg/IMG_3734.jpg",
    "./amg/IMG_3739.jpg",
    "./amg/IMG_3747.jpg",
    "./amg/IMG_3738.jpg",
    "./amg/IMG_3735.jpg",
    "./amg/IMG_4331.jpg",
    "./amg/IMG_4441.jpg",
    "./amg/IMG_4434.jpg",
    "./amg/IMG_4333.jpg",
    "./amg/IMG_4427.jpg",
    "./amg/IMG_6574.jpg",
    "./amg/IMG_5321.jpg",
    "./amg/IMG_5324.jpg",
    "./amg/IMG_5320.jpg",
    "./amg/IMG_5318.jpg",
    "./amg/IMG_5325.jpg",
    "./amg/IMG_5319.jpg",
    "./amg/IMG_6335.jpg",
    "./amg/IMG_6384.jpg",
    "./amg/IMG_6337.jpg",
    "./amg/IMG_6308.jpg",
    "./amg/IMG_6383.jpg",
    "./amg/IMG_6363.jpg",
    "./amg/IMG_6362.jpg",
    "./amg/IMG_6338.jpg",
    "./amg/IMG_6376.jpg",
    "./amg/IMG_6336.jpg",
    "./amg/IMG_6345.jpg",
    "./amg/IMG_6385.jpg",
    "./amg/IMG_6307.jpg",
    "./amg/IMG_5667.jpg",
    "./amg/IMG_6315.jpg",
    "./amg/IMG_5671.jpg",
    "./amg/IMG_5665.jpg",
    "./amg/IMG_5689.jpg",
    "./amg/IMG_6300.jpg",
    "./amg/IMG_6298.jpg",
    "./amg/IMG_5688.jpg",
    "./amg/IMG_5699.jpg",
    "./amg/IMG_5696.jpg",
    "./amg/IMG_5698.jpg",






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

