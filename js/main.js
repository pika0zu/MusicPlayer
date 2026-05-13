const frame = document.querySelector("section");
const lists = frame.querySelectorAll("article");
const audio = frame.querySelectorAll("audio");
const prev = document.querySelector(".btnPrev");
const next = document.querySelector(".btnNext");
const deg= 45; // 각각의 article 요소가 회전할 각도
const len = lists.length-1; // 순번이 0부터 시작하므로 전체 개수에서 1을 빼줌
let i = 0;
let num = 0; //좌우 버튼을 클릭할 때마다 frame 요소를 회전하기 위해 카운트값으로 활용할 변수
let active = 0; // 활성화 패널의 순번이 저장될 변수

//전체 리스트가 회전할 때 가운데 있는 패널 활성화
function activation(index, lists) { // 인수 2개를 매개변수로 받는 함수 정의
    for(let el of lists) {// article의 전체 갯수(8)만큼 반복
        el.classList.remove("on"); // 모든 패널의 on클래스 제거
    }
    lists[index].classList.add("on"); // 인수로 받은 순번의 패널만 on 클래스 추가
}

// article의 전체 갯수(8)만큼 반복하면서 초기 위칫값 지정
for (let el of lists) { // 반복하는 요소가 담길 변수 of 반복시킬 그룹 
    let pic = el.querySelector(".pic");
    el.style.transform = `rotate(${deg*i}deg) translateY(-100vh)`; // 각 요소를 45도씩 회전하고 위로 배치
    pic.style.backgroundImage = `url(img/member${i+1}.jpg)`;
    i++;

    let play = el.querySelector(".play");
    let pause = el.querySelector(".pause");
    let load = el.querySelector(".load");

    //play 버튼 클릭 시 이벤트 연결 
    play.addEventListener("click", e => {
        let isActive = e.currentTarget.closest("article").classList.contains("on"); // 현재 요소에서 제일 가까운 부모 article 요소를 찾아 on 클래스가 있는지 확인하여 변수에 저장
        if(isActive) { // on 클래스가 있을경우(true)만 패널의 컨트롤 기능 활성화
            e.currentTarget.closest("article").querySelector(".pic").classList.add("on"); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 .pic 요소를 선택하여 on 클래스 추가 - 회전
            e.currentTarget.closest("article").querySelector("audio").play(); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 audio 요소를 선택하여 재생
        }

    });

    //pause 버튼 클릭 시 이벤트 연결 
    pause.addEventListener("click", e => {
        let isActive = e.currentTarget.closest("article").classList.contains("on");
        if(isActive) { // on 클래스가 있을경우(true)만 패널의 컨트롤 기능 활성화
             e.currentTarget.closest("article").querySelector(".pic").classList.remove("on"); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 .pic 요소를 선택하여 on 클래스 제거 - 회전 멈춤
            e.currentTarget.closest("article").querySelector("audio").pause(); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 audio 요소를 선택하여 일시정지
        }

    });
    
    //load 버튼 클릭 시 이벤트 연결 
    load.addEventListener("click", e => {
        let isActive = e.currentTarget.closest("article").classList.contains("on");
        if(isActive) { // on 클래스가 있을경우(true)만 패널의 컨트롤 기능 활성화
            e.currentTarget.closest("article").querySelector(".pic").classList.add("on"); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 .pic 요소를 선택하여 on 클래스 추가 - 회전
            e.currentTarget.closest("article").querySelector("audio").load(); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 audio 요소를 선택하여 로드
            e.currentTarget.closest("article").querySelector("audio").play(); // 현재 요소에서 제일 가까운 부모 aritcle 요소를 찾아 audio 요소를 선택하여 재생
        }

    });
}

// 모든 오디오 요소를 반복하면서 정지시키고 .pic 요소의 모션을 중지해서 초기화
function initMusic() { // 함수 정의
    for (let el of audio) {
        el.pause();
        el.load();
        el.closest("article").querySelector(".pic").classList.remove("on");
    }
}

prev.addEventListener("click", () => {
    initMusic(); // 음악 초기화 함수 호출

    num++;
    frame.style.transform = `rotate(${deg * num}deg)`; // 45도씩 시계방향으로 회전

    (active == 0 ) ? active = len : active--; // 현재 패널의 순번이 0이면 마지막 패널의 순번(7)으로 변경, 아니면 순번을 1씩 감소
    activation(active, lists); // 함수 호출
});

next.addEventListener("click", () => {
    initMusic(); // 음악 초기화 함수 호출

    num--;
    frame.style.transform = `rotate(${deg * num}deg)`; // 45도씩 반시계방향으로 회전

    (active == len ) ? active = 0 : active++; // 현재 패널의 순번이 마지막 순번(7)이면 0으로 변경, 아니면 순번을 1씩 증가
    activation(active, lists); // 함수 호출
});