$(function(){//스크립트 시작
    // slide
    var n=0;//번호변수, 전역변수
    var dis=0;//위치변수(거리), 전역변수

    // 반복하는 스크립트 동작을 사용자정의 함수로 제작할수 있다.
    function sMoving(){
        dis=n*(-1)*100+"%";
        $(".slide ul").css({left: dis});
        $(".rolling li").removeClass("active");
        $(".rolling li").eq(n).addClass("active");
    }

    // rolling li
    $(".rolling li").click(function(e){
        e.preventDefault();
        n=$(this).index();
        // console.log(n);
        sMoving();
    });

    // setInterval
    setInterval(function(){
        if(n<2){
            n++;
        }else{
            n=0;
        }
        sMoving();
    },3000);



});//스크립트 끝