
const images = [
    "./Mclaren/IMG_7096.jpg",
    "./Mclaren/IMG_7088.jpg",
    "./Mclaren/IMG_7091.jpg",
    "./Mclaren/IMG_7101.jpg",
    "./Mclaren/IMG_7119.jpg",
    "./Mclaren/IMG_7103.jpg",
    "./Mclaren/IMG_7102.jpg",
    "./Mclaren/IMG_7106.jpeg",
    "./Mclaren/IMG_7118.jpg",
    "./Mclaren/IMG_7107.jpg",
    "./Mclaren/IMG_7113.jpg",
    "./Mclaren/IMG_7111.jpg",
    "./Mclaren/IMG_7114.jpg",
    "./Mclaren/IMG_7110.jpg",
    "./Mclaren/IMG_7090.jpg",
    "./Mclaren/IMG_7120.jpg",
    "./Mclaren/IMG_7105.jpg",
    "./Mclaren/IMG_7099.jpg",
    "./Mclaren/IMG_7100.jpg",
    "./Mclaren/IMG_7104.jpg",
    "./Mclaren/IMG_7116.jpg",
    "./Mclaren/IMG_6631.jpg",
    "./Mclaren/IMG_6632.jpg",
    "./Mclaren/IMG_6630.jpg",
    "./Mclaren/IMG_6585.jpg",
    "./Mclaren/IMG_6598.jpg",
    "./Mclaren/IMG_6596.jpg",
    "./Mclaren/IMG_4469.jpg",
    "./Mclaren/IMG_6586.jpg",
    "./Mclaren/IMG_2322.jpg",
    "./Mclaren/IMG_2316.jpg",
    "./Mclaren/IMG_2318.jpg",
    "./Mclaren/IMG_2327.jpg",
    "./Mclaren/IMG_6592.jpg",
    "./Mclaren/IMG_4472.jpg",
    "./Mclaren/IMG_3784.jpg",
    "./Mclaren/IMG_5501.jpg",
    "./Mclaren/IMG_5497.jpg",
    "./Mclaren/IMG_5507.jpg",
    "./Mclaren/IMG_2787.jpg",
    "./Mclaren/IMG_3102.jpg",
    "./Mclaren/IMG_5503.jpg",
    "./Mclaren/IMG_5504.jpg",
    "./Mclaren/IMG_5492.jpg",
    "./Mclaren/IMG_5494.jpg",
    "./Mclaren/IMG_5516.jpg",
    "./Mclaren/IMG_5517.jpg",
    "./Mclaren/IMG_5500.jpg",
    "./Mclaren/IMG_2920.jpg",
    "./Mclaren/IMG_2922.jpg",
    "./Mclaren/IMG_2926.jpg",
    "./Mclaren/IMG_2925.jpg",
    "./Mclaren/IMG_2928.jpg",
    "./Mclaren/IMG_3404.jpg",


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
        image: './Mclaren/IMG_7101.jpg',
        title: '. Every limit can be surpassed.',
        content: '. Every limit can be surpassed.'
    },
    {
        image: './Mclaren/IMG_7119.jpg',
        title: ' Development Stories',
        content: 'All over the world, from labs to real-life, teams work tirelessly to make sure every McLaren lasts a lifetime. The  is no exception.'
    },
    {
        image: './Mclaren/IMG_7112.jpg',
        title: 'The new : Benchmark. Beaten.',
        content: 'The new McLaren  has arrived, setting a new – and exhilarating – benchmark for supercar performance and driver engagement. Watch the full launch here.'
    },
    {
        image: './Mclaren/IMG_2322.jpg',
        title: '765LT Stories',
        content: 'The McLaren Longtail name has a well-earned reputation, the cars in this series are engineered for an extreme ride.'
    },
    {
        image: './Mclaren/IMG_6593.jpeg',
        title: 'History in Motion - 60th Anniversary Options',
        content: 'To celebrate six decades of McLaren, a stunning selection of beautifully executed and engineered 60th Anniversary Options have been created for , Artura and GT. '

    },
    {
        image: './Mclaren/IMG_6586.jpeg',
        title: ' Development Stories',
        content: ''
    },
    {
        image: './Mclaren/IMG_3507.jpeg',
        title: ' Development Stories',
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
const speedCapped = 332;
let filledPercentage = speedCounter / speedCapped;


const filledTorque = document.querySelector('#filled-torque');
let torqueCounter = 0;
const torqueCapped = 800;
let torquePercentage = torqueCounter / torqueCapped;

const filledPower = document.querySelector('#filled-power');
let powerCounter = 0;
const powerCapped = 750;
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














