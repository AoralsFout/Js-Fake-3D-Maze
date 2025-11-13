var mapArr = [
    [0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 1, 1, 1, 0, 1, 0],
    [0, 0, 1, 0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0],
    [0, 1, 0, 0, 1, 0, 1, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [0, 0, 0, 0, 0, 0, 0, 0],
];
var mapArrXYArr = [];

function getMapXY(mapArrName, eleArrName, ele) { //获取二维数组指定元素坐标
    if (eleArrName.length = 0) {
        console.error("eleArrName 必须是一个空数组!");
    }
    for (var i = 0; i < mapArrName.length; i++) {
        for (var j = 0; j < mapArrName[i].length; j++) {
            if (mapArrName[i][j] == ele) {
                var X = j;
                var Y = mapArrName.length - 1 - i;
                var XY = [X, Y];
                eleArrName[eleArrName.length] = XY;
            }
        }
    }
}

function getMapEle(mapArrName, X, Y) { //获取二位数组指定坐标元素
    for (var i = 0; i < mapArrName.length; i++) {
        if (mapArrName.length - 1 - i == Y) {
            for (var j = 0; j < mapArrName[i].length; j++) {
                if (j == X) {
                    return mapArrName[i][j];
                }
            }
        }
    }
}

getMapXY(mapArr, mapArrXYArr, 1)

// var startLocation = mapArrXYArr[Math.round(Math.random() * mapArrXYArr.length - 1)];
var startLocation = [1, 1]
console.log("随机出生点为" + startLocation);
var directionArr = [1, 2, 3, 4] //1,2,3,4 对应 东南西北;
var direction = 1;


window.onload = document.addEventListener('keydown', function(e) { //转换视角
    if (e.keyCode == 76) { //L键开启日志
        if (document.getElementById("log").style.display == "block") {
            document.getElementById("log").style.display = "none";
        } else {
            document.getElementById("log").style.display = "block";
        }
    }
    if (e.keyCode == 81) { //Q键向左转视角
        for (var i = 0; i < directionArr.length; i++) {
            if (directionArr[i] = direction) {
                direction = direction - 1;
                if (direction == 0) {
                    direction = 4;
                }
                console.log("现在的方向是" + direction);
                rendering(mapArr, startLocation, direction)
                break;
            }
        }
    }
    if (e.keyCode == 69) { //E键向右转视角
        for (var i = 0; i < directionArr.length; i++) {
            if (directionArr[i] = direction) {
                direction = direction + 1;
                if (direction == 5) {
                    direction = 1;
                }
                console.log("现在的方向是" + direction);
                rendering(mapArr, startLocation, direction)
                break;
            }
        }
    }
    if (e.keyCode == 87 || e.keyCode == 38) { //W或↑键向前走
        if (direction == 1) {
            startLocation[0] = startLocation[0] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向前走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 2) {
            startLocation[1] = startLocation[1] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向前走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 3) {
            startLocation[0] = startLocation[0] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向前走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 4) {
            startLocation[1] = startLocation[1] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向前走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
    }
    if (e.keyCode == 65 || e.keyCode == 37) { //A或←键向左走
        if (direction == 1) {
            startLocation[1] = startLocation[1] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向左走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 2) {
            startLocation[0] = startLocation[0] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向左走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 3) {
            startLocation[1] = startLocation[1] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向左走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 4) {
            startLocation[0] = startLocation[0] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向左走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
    }
    if (e.keyCode == 68 || e.keyCode == 39) { //D或→键向右走
        if (direction == 1) {
            startLocation[1] = startLocation[1] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向右走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 2) {
            startLocation[0] = startLocation[0] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向右走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 3) {
            startLocation[1] = startLocation[1] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向右走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 4) {
            startLocation[0] = startLocation[0] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向右走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
    }
    if (e.keyCode == 83 || e.keyCode == 40) { //S或↓键向后退
        if (direction == 1) {
            startLocation[0] = startLocation[0] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向后走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 2) {
            startLocation[1] = startLocation[1] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向后走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 3) {
            startLocation[0] = startLocation[0] + 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[0] = startLocation[0] - 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向后走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
        if (direction == 4) {
            startLocation[1] = startLocation[1] - 1
            if (getMapEle(mapArr, startLocation[0], startLocation[1]) == 0) {
                startLocation[1] = startLocation[1] + 1
            } else {
                rendering(mapArr, startLocation, direction)
                console.log("向后走一步");
                console.log("当前坐标:" + startLocation);
            }
        }
    }
})

var renderingArr = [];

var canvas = document.getElementById('display');
canvas.width = 700;
canvas.height = 700;

var vanishingPoints = [0.5 * canvas.width, 0.5 * canvas.height];

var ctx = canvas.getContext('2d');

var a = (canvas.width * 2) / 3;
var vision = 6; //视野

rendering(mapArr, startLocation, direction)

function rendering(mapArrName, startLocation, direction) {

    canvas.height = canvas.height;
    canvas.width = canvas.width;
    ctx.lineWidth = 2;

    // ctx.moveTo(0, 0);
    // ctx.lineTo(canvas.width, 0);
    // ctx.lineTo(canvas.width, canvas.height);
    // ctx.lineTo(0, canvas.height);
    // ctx.fillStyle = "white";
    // ctx.fill();
    // ctx.stroke();

    //水平中分
    ctx.moveTo(0, vanishingPoints[1]);
    ctx.lineTo(canvas.width, vanishingPoints[1]);
    ctx.stroke();
    for (var i = 0; i <= vision; i++) { //水平线
        ctx.moveTo(vanishingPoints[0], vanishingPoints[1] + (a / (2 ** i)));
        ctx.lineTo(0, vanishingPoints[1] + (a / (2 ** i)));
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0], vanishingPoints[1] + (a / (2 ** i)));
        ctx.lineTo(canvas.width, vanishingPoints[1] + (a / (2 ** i)));
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0], vanishingPoints[1] - (a / (2 ** i)));
        ctx.lineTo(0, vanishingPoints[1] - (a / (2 ** i)));
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0], vanishingPoints[1] - (a / (2 ** i)));
        ctx.lineTo(canvas.width, vanishingPoints[1] - (a / (2 ** i)));
        ctx.stroke();
    }
    for (var i = 0; i < vision; i++) { //两边到消失点的线
        ctx.moveTo(vanishingPoints[0] + a + 2 * a * i, vanishingPoints[1] + a); //下右边
        ctx.lineTo(vanishingPoints[0], vanishingPoints[1]);
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0] - a - 2 * a * i, vanishingPoints[1] + a); //下左边
        ctx.lineTo(vanishingPoints[0], vanishingPoints[1]);
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0] + a + 2 * a * i, vanishingPoints[1] - a); //上右边
        ctx.lineTo(vanishingPoints[0], vanishingPoints[1]);
        ctx.stroke();
        ctx.moveTo(vanishingPoints[0] - a - 2 * a * i, vanishingPoints[1] - a); //上左边
        ctx.lineTo(vanishingPoints[0], vanishingPoints[1]);
        ctx.stroke();
    }
    for (var i = 0; i < mapArrName.length; i++) { //地图每列y
        for (var j = 0; j < mapArrName[i].length; j++) { //地图每行x
            if (startLocation[0] == j && startLocation[1] == mapArrName.length - 1 - i) { //遍历地图 如果找到xy坐标
                if (direction == 1) { //如果方向是东边
                    for (var k = 0; k <= vision; k++) { //向前检测
                        for (var l = 0; l <= vision; l++) {
                            if (getMapEle(mapArrName, startLocation[0] + k, startLocation[1]) == 0) { //检测前方墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                            }
                            if (getMapEle(mapArrName, startLocation[0] + k, startLocation[1] - l) == 0) { //检测右边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] + k, startLocation[1] + l) == 0) { //检测左边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                        }
                    }
                }
                if (direction == 2) { //如果方向是南边
                    for (var k = 0; k <= vision; k++) { //向前检测
                        for (var l = 0; l <= vision; l++) {
                            if (getMapEle(mapArrName, startLocation[0], startLocation[1] - k) == 0) { //检测前方墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] - l, startLocation[1] - k) == 0) { //检测右边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] + l, startLocation[1] - k) == 0) { //检测左边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                        }
                    }
                }
                if (direction == 3) { //如果方向是西边
                    for (var k = 0; k <= vision; k++) { //向前检测
                        for (var l = 0; l <= vision; l++) {
                            if (getMapEle(mapArrName, startLocation[0] - k, startLocation[1]) == 0) { //检测前方墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] - k, startLocation[1] + l) == 0) { //检测右边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] - k, startLocation[1] - l) == 0) { //检测左边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                        }
                    }
                }
                if (direction == 4) { //如果方向是北边
                    for (var k = 0; k <= vision; k++) { //向前检测
                        for (var l = 0; l <= vision; l++) {
                            if (getMapEle(mapArrName, startLocation[0], startLocation[1] + k) == 0) { //检测前方墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] + l, startLocation[1] + k) == 0) { //检测右边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) + l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) + l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                            if (getMapEle(mapArrName, startLocation[0] - l, startLocation[1] + k) == 0) { //检测左边墙
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //前面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)));
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k))); //左侧面
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] - (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k)))
                                ctx.fill();
                                ctx.moveTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] - (a / (2 ** k))); //右侧面
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] - (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** (k + 1))) - l * 2 * (a / (2 ** (k + 1))), vanishingPoints[1] + (a / (2 ** (k + 1))));
                                ctx.lineTo(vanishingPoints[0] + (a / (2 ** k)) - l * 2 * (a / (2 ** k)), vanishingPoints[1] + (a / (2 ** k)))
                                ctx.fill();
                            }
                        }
                    }
                }
            }
        }
    }
}

var x = 0;
var y = 0;
var l = 0;
var t = 0;
var isDown = false;
canvas.onmousedown = function(e) {
    x = e.clientX;
    y = e.clientY;
    l = vanishingPoints[0];
    t = vanishingPoints[1];
    isDown = true;
};
window.onmousemove = function(e) {
    if (isDown == false) { return }
    var nx = e.clientX;
    var ny = e.clientY;
    var nl = nx - (x - l);
    var nt = ny - (y - t);
    vanishingPoints[1] = nt;
    if (nl > canvas.width) {
        vanishingPoints[0] = canvas.width;
    } else if (nl < 0) {
        vanishingPoints[0] = 0
    } else {
        vanishingPoints[0] = nl
    }
    if (nt > (canvas.height * 2) / 3) {
        vanishingPoints[1] = (canvas.height * 2) / 3;
    } else if (nt < canvas.height / 3) {
        vanishingPoints[1] = canvas.height / 3
    } else {
        vanishingPoints[1] = nt
    }
    rendering(mapArr, startLocation, direction);
};
canvas.onmouseup = function() {
    isDown = false;
};