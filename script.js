let cal=document.querySelector('#calendar');
let table=document.querySelector('#table');
let body=document.querySelector('.body');
let next=document.querySelector('.next');
let prevent=document.querySelector('.prevent');
let date=new Date;
let year=date.getFullYear();
let month=date.getMonth();
let divInfo=document.createElement('div');
let arrSeasons=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь',];
divInfo.innerHTML=`<h1>${year+' '+arrSeasons[date.getMonth()]}</h1>`;
cal.insertBefore(divInfo,table);
draw(body,year,month);

let iNext=month;
let iyear=year
next.addEventListener('click',(event)=>{
iNext++;
body.textContent='';
 let nextYear=getNextYear(iyear,iNext)
 let nextMonth=getNextMonth(iNext);
// console.log(nextYear,nextMonth);
divInfo.innerHTML=`<h1>${nextYear+' '+arrSeasons[nextMonth]}</h1>`
draw(body,nextYear,nextMonth);
    
})


prevent.addEventListener('click',()=>{
iNext--;
body.textContent='';
 let nextYear=getPrevYear(iyear,iNext)
 let nextMonth=getPrevMonth(iNext);
// console.log(nextYear,nextMonth);
divInfo.innerHTML=`<h1>${nextYear+' '+arrSeasons[nextMonth]}</h1>`
draw(body,nextYear,nextMonth);
})

function getPrevYear(year,mon){
    if(mon>0){
        return year;
    }else if (mon<=0){
        iNext=11;
         iyear-=1
        return iyear;
    }
}

function getPrevMonth(month){
    console.log(month,'getNext');
if(month>11){
    return 0;
}else{
    return month;
}
}
function getNextYear(year,mon){
    if(mon<12){
        return year;
    }else if (mon>11){
        iNext=0;
         iyear+=1
        return iyear;
    }
}

function getNextMonth(month){
    console.log(month,'getNext');
if(month>11){
    return 0;
}else{
    return month;
}
}

function getLastDay(day,month){
    return new Date(year,month+1,0);
}

function range(count){
    let arr=[];
    for(let i=1;i<=count;i++){
        arr.push(i)
    };
    return arr;
}

function getWeekFirst(year,month){
    let getNumDayFirst=new Date(year,month,1);
    return getNumDayFirst.getDay();
};

 function getWeekLast(month){
let getLastDayM=getLastDay(0,month).getDay();
return getLastDayM;

};

function normalize(arr,begin,end){
    let undefindArr=[];
    
    undefindArr.length=begin;
    arr.unshift(...undefindArr);
    
    undefindArr.length=end;
    arr.push(...undefindArr);
    
    return arr;
    
}

function chunk(arr,num){
    let arrDouble=[];
    
    for(let i=0;i<=arr.length-1;i+=7){
        arrDouble.push(arr.slice(i,i+7));
    }
    
    return arrDouble;
}

function createTable(arr,tbody){
    arr.forEach(element => {
        let tr=document.createElement('tr');
        element.forEach(subelem=>{
            let td=document.createElement('td');
            td.textContent=subelem;
            tr.append(td);
        })
        tbody.append(tr);
    });
}
function draw(body,year,month){
    let currentDate=getLastDay(0,month);
    let arrDay=range(currentDate.getDate());
    
    let weekFirst=getWeekFirst(year,month);
    let weekLast=getWeekLast(month);
    let doubCalendarArr=chunk(normalize(arrDay,weekFirst,6-weekLast),7);
    console.log('NEXT PART')
    createTable(doubCalendarArr,body);
    
}