//程序理论适用时间段 1583 年 到 3199 年，即格里高利历后一年到3200前一年，3200年是否为闰年待定。
//全局变量，把起始时间和结束时间改一下就可以更换排盘的年份范围，这里为最近的240年时间段。
var gStartYear = 1924;
var gEndYear = 2164;
//绘图控件
var syCanvas = document.getElementById("syCanvas");
//男方年月日时分
var nanYear = document.getElementById("nanYear");
var nanMonth = document.getElementById("nanMonth");
var nanDay = document.getElementById("nanDay");
var nanHour = document.getElementById("nanHour");
var nanMinute = document.getElementById("nanMinute");
//女方年月日时分
var nvYear = document.getElementById("nvYear");
var nvMonth = document.getElementById("nvMonth");
var nvDay = document.getElementById("nvDay");
var nvHour = document.getElementById("nvHour");
var nvMinute = document.getElementById("nvMinute");

/**************************************************/
//公历控件的初始化和动态更新
function InitYears()    //初始化时一次性调用
{
    //清空旧的
    nanYear.length = 0;  
    nvYear.length = 0;
    var curOpNan;
    var curOpNv;
    for(var i=gStartYear; i<=gEndYear; i++)
    {
        //男方
        curOpNan = document.createElement('option');
        curOpNan.value = i;
        curOpNan.text = String(i);
        nanYear.add(curOpNan, null);
        //女方
        curOpNv = document.createElement('option');
        curOpNv.value = i;
        curOpNv.text = String(i);
        nvYear.add(curOpNv, null);
    }
    //默认选择2000年
    nanYear.selectedIndex = 2000 - gStartYear;
    nvYear.selectedIndex = 2000 - gStartYear;
}
//初始是2000年1月份
function InitDays() //初始化时一次性调用
{
    //清空旧的一个选项
    nanDay.length = 0;
    nvDay.length = 0;
    var curOpNan;
    var curOpNv;
    //添加，2000年1月
    var nCount = 31;
    for(var i=1; i<=nCount; i++)
    {
        curOpNan = document.createElement('option');
        curOpNan.value = i;
        curOpNan.text = String(i);
        nanDay.add(curOpNan, null);
        //女
        curOpNv = document.createElement('option');
        curOpNv.value = i;
        curOpNv.text = String(i);
        nvDay.add(curOpNv, null);
    }
}

//公历平年每月天数
var gGLDaysInMonth = new Array
   (31, 28, 31, 30,
    31, 30, 31, 31,
    30, 31, 30, 31);
//根据公历年份、月份获知该月的天数 
function GetGLDaysCountByYearAndMonth(year, month)
{
    if(month != 2)
    {
        //不是2月，不管闰年
        return gGLDaysInMonth[month - 1];        
    };
    //下面是2月，判断是否闰月
    if( IsGLRunNian(year) )
    {
        return 29;
    }
    else
    {
        return 28;
    }
}//
//判断公历闰年，格里高利历
function IsGLRunNian(year)
{
    if( (year % 4) != 0 )
    {
        //非闰年
        return false;
    };
    //被4整除的
    if( (year % 100) == 0 )//被100整除
    {
        if( (year%400) == 0 )//被400整除
        {
            return true;
        }
        else//不被400整除
        {
            return false;
        }
    }
    else//不被100整除，被4整除
    {
        return true;
    }
}

//根据年份变化，考虑是否更新日期
function OnNanYearChanged()
{
    //年份变化只影响2月
    var curYear = nanYear.value;
    var curMonth = nanMonth.value;
    if(curMonth != 2)
    {
        return; //不是2月
    }
    //是2月
    var oldDaysCount = nanDay.length;
    var newDaysCount = GetGLDaysCountByYearAndMonth(curYear, curMonth);
    if( oldDaysCount == newDaysCount )
    {
        //旧的天数和新的天数没变，不需要改动
        return;
    }
    //天数有变化
    if( oldDaysCount > newDaysCount )//旧的是29天，新的是28天
    {
        nanDay.remove(29 - 1);    //移除末尾的29号
    }
    else//旧的28天，新的29天
    {
        var curOp = document.createElement('option');
        curOp.value = 29;
        curOp.text = "29";
        nanDay.add(curOp, null);
    }
}
//根据月份变化，考虑是否更新日期
function OnNanMonthChanged()
{
    var curYear = nanYear.value;
    var curMonth = nanMonth.value;
    //根据年月设置天数
    //旧的天数，全部移除掉
    var oldCount = nanDay.length;
    var newCount =  GetGLDaysCountByYearAndMonth(curYear, curMonth);
    //如果天数一样不用变化
    if( oldCount == newCount )
    {
        return;
    }
    //新旧天数不一样，多退少补
    if( oldCount > newCount )
    {
        //多了的删掉
        for(var i=oldCount; i>newCount; i--)
        {
            nanDay.remove( i-1 );
        }
    }
    else
    {
        //少了补齐
        for(var i=oldCount+1; i<=newCount; i++)
        {
            var curOp = document.createElement('option');
            curOp.value = i;
            curOp.text = String(i);
            nanDay.add(curOp, null);
        }
    }
}

//根据年份变化，考虑是否更新日期
function OnNvYearChanged()
{
    //年份变化只影响2月
    var curYear = nvYear.value;
    var curMonth = nvMonth.value;
    if(curMonth != 2)
    {
        return; //不是2月
    }
    //是2月
    var oldDaysCount = nvDay.length;
    var newDaysCount = GetGLDaysCountByYearAndMonth(curYear, curMonth);
    if( oldDaysCount == newDaysCount )
    {
        //旧的天数和新的天数没变，不需要改动
        return;
    }
    //天数有变化
    if( oldDaysCount > newDaysCount )//旧的是29天，新的是28天
    {
        nvDay.remove(29 - 1);    //移除末尾的29号
    }
    else//旧的28天，新的29天
    {
        var curOp = document.createElement('option');
        curOp.value = 29;
        curOp.text = "29";
        nvDay.add(curOp, null);
    }
}
//根据月份变化，考虑是否更新日期
function OnNvMonthChanged()
{
    var curYear = nvYear.value;
    var curMonth = nvMonth.value;
    //根据年月设置天数
    //旧的天数，全部移除掉
    var oldCount = nvDay.length;
    var newCount =  GetGLDaysCountByYearAndMonth(curYear, curMonth);
    //如果天数一样不用变化
    if( oldCount == newCount )
    {
        return;
    }
    //新旧天数不一样，多退少补
    if( oldCount > newCount )
    {
        //多了的删掉
        for(var i=oldCount; i>newCount; i--)
        {
            nvDay.remove( i-1 );
        }
    }
    else
    {
        //少了补齐
        for(var i=oldCount+1; i<=newCount; i++)
        {
            var curOp = document.createElement('option');
            curOp.value = i;
            curOp.text = String(i);
            nvDay.add(curOp, null);
        }
    }
}

//////////////////////////////
//纳音合婚表，行列为双方元神，计算同性生克，异性的计算额外加分
//范围 1分 到 10分

//相克    1到2
//同五行  7到8
//相生    9到10

//邻生：顺1位加分。隔生：顺2位加分。象限生 加分，象限克 减分。
var NaYinHeHunBiao  = 
[	    //海中金 炉中火 大林木 路旁土 剑风金 山头火 洞下水 城墙土 白腊金 杨柳木 泉中水 屋上土 霹雷火 松柏木 长流水 沙中金 山下火 平地木 壁上土 金箔金 覆灯火 天河水 大泽土 钗钏金 桑松木 大溪水 沙中土 天上火 石榴木 大海水
/*海中金*/ [7,     3,     3,     9,     7,     1,     9,     9,     7,     3,     9,     9,     1,     3,     8,     7,     1,     3,     9,     7,      1,     9,     9,     7,     3,    9,     9,     1,      3,     9],
/*炉中火*/ [3,     7,     9,     9,     1,     7,     3,     9,     1,     9,     3,     9,     7,     9,     1,     1,     7,     9,     9,     1,      7,     1,     9,     1,     9,    3,     9,     7,      9,     3],
/*大林木*/ [3,     9,     7,     3,     3,     9,     9,     1,     1,     7,     9,     1,     9,     7,     9,     1,     9,     7,     1,     1,      9,     9,     1,     1,     7,    9,     1,     9,      7,     9],
/*路旁土*/ [9,     9,     3,     7,     9,     9,     1,     7,     9,     1,     1,     7,     9,     1,     1,     9,     9,     1,     7,     9,      9,     1,     7,     9,     1,    1,     7,     9,      1,     1],
/*剑风金*/ [7,     1,     3,     9,     7,     3,     9,     9,     7,     1,     9,     9,     1,     1,     9,     7,     1,     1,     9,     7,      1,     9,     9,     7,     3,    9,     9,     1,      1,     9],
/*山头火*/ [1,     7,     9,     9,     3,     7,     3,     9,     1,     9,     1,     9,     7,     9,     1,     1,     7,     9,     9,     1,      7,     1,     9,     1,     9,    1,     9,     7,      9,     1],
/*洞下水*/ [9,     3,     9,     1,     9,     3,     7,     3,     9,     9,     7,     1,     1,     9,     7,     9,     1,     9,     1,     9,      1,     7,     1,     9,     9,    7,     1,     1,      9,     7],
/*城墙土*/ [9,     9,     1,     7,     9,     9,     3,     7,     9,     3,     1,     7,     9,     1,     1,     9,     9,     1,     7,     9,      9,     1,     7,     9,     1,    1,     7,     9,      1,     1],
/*白腊金*/ [7,     1,     1,     9,     7,     1,     9,     9,     7,     3,     9,     9,     1,     1,     9,     7,     1,     1,     9,     7,      1,     9,     9,     7,     3,    9,     9,     1,      1,     9],
/*杨柳木*/ [3,     9,     7,     1,     1,     9,     9,     3,     3,     7,     9,     3,     9,     7,     9,     1,     9,     7,     1,     1,      9,     9,     1,     1,     7,    9,     1,     9,      7,     9],
/*泉中水*/ [9,     3,     9,     1,     9,     1,     7,     1,     9,     9,     7,     3,     3,     9,     7,     9,     1,     9,     1,     9,      1,     7,     1,     9,     9,    7,     1,     1,      9,     7],
/*屋上土*/ [9,     9,     1,     7,     9,     9,     1,     7,     9,     3,     3,     7,     9,     3,     1,     9,     9,     1,     7,     9,      9,     1,     7,     9,     1,    1,     7,     9,      1,     1],
/*霹雷火*/ [1,     7,     9,     9,     1,     7,     1,     9,     1,     9,     3,     9,     7,     9,     3,     1,     7,     9,     9,     1,      7,     1,     9,     1,     9,    1,     9,     7,      9,     1],
/*松柏木*/ [3,     9,     7,     1,     1,     9,     9,     1,     1,     7,     9,     3,     9,     7,     9,     3,     9,     7,     1,     1,      9,     9,     1,     1,     7,    9,     1,     9,      7,     9],
/*长流水*/ [8,     1,     9,     1,     9,     1,     7,     1,     9,     9,     7,     1,     3,     9,     7,     9,     3,     9,     1,     9,      1,     7,     1,     8,     9,    7,     1,     1,      9,     7],

/*沙中金*/ [7,     1,     1,     9,     7,     1,     9,     9,     7,     1,     9,     9,     1,     3,     9,     7,     3,     3,     9,     7,      1,     9,     9,     7,     3,    9,     9,     1,      1,     9],
/*山下火*/ [1,     7,     9,     9,     1,     7,     1,     9,     1,     9,     1,     9,     7,     9,     3,     3,     7,     9,     9,     1,      7,     1,     9,     1,     9,    1,     9,     7,      9,     1],
/*平地木*/ [3,     9,     7,     1,     1,     9,     9,     1,     1,     7,     9,     1,     9,     7,     9,     3,     9,     7,     3,     3,      9,     9,     1,     1,     7,    9,     1,     9,      7,     9],
/*壁上土*/ [9,     9,     1,     7,     9,     9,     1,     7,     9,     1,     1,     7,     9,     1,     1,     9,     9,     3,     7,     9,      9,     1,     7,     9,     1,    1,     7,     9,      1,     1],
/*金箔金*/ [7,     1,     1,     9,     7,     1,     9,     9,     7,     1,     9,     9,     1,     1,     9,     7,     1,     3,     9,     7,      3,     9,     9,     7,     3,    9,     9,     1,      1,     9],
/*覆灯火*/ [1,     7,     9,     9,     1,     7,     1,     9,     1,     9,     1,     9,     7,     9,     1,     1,     7,     9,     9,     3,      7,     3,     9,     1,     9,    1,     9,     7,      9,     1],
/*天河水*/ [9,     1,     9,     1,     9,     1,     7,     1,     9,     9,     7,     1,     1,     9,     7,     9,     1,     9,     1,     9,      3,     7,     1,     9,     9,    7,     1,     1,      9,     7],
/*大泽土*/ [9,     9,     1,     7,     9,     9,     1,     7,     9,     1,     1,     7,     9,     1,     1,     9,     9,     1,     7,     9,      9,     1,     7,     9,     3,    1,     7,     9,      1,     1],
/*钗钏金*/ [7,     1,     1,     9,     7,     1,     9,     9,     7,     1,     9,     9,     1,     1,     8,     7,     1,     1,     9,     7,      1,     9,     9,     7,     3,    9,     9,     1,      1,     9],
/*桑松木*/ [3,     9,     7,     1,     3,     9,     9,     1,     3,     7,     9,     1,     9,     7,     9,     3,     9,     7,     1,     3,      9,     9,     3,     3,     7,    9,     3,     8,      7,     9],
/*大溪水*/ [9,     3,     9,     1,     9,     1,     7,     1,     9,     9,     7,     1,     1,     9,     7,     9,     1,     9,     1,     9,      1,     7,     1,     9,     9,    7,     3,     3,      9,     7],
/*沙中土*/ [9,     9,     1,     7,     9,     9,     1,     7,     9,     1,     1,     7,     9,     1,     1,     9,     9,     1,     7,     9,      9,     1,     7,     9,     3,    3,     7,     9,      1,     1],
/*天上火*/ [1,     7,     9,     9,     1,     7,     1,     9,     1,     9,     1,     9,     7,     9,     1,     1,     7,     9,     9,     1,      7,     1,     9,     1,     8,    3,     9,     7,      8,     3],
/*石榴木*/ [3,     9,     7,     1,     1,     9,     9,     1,     1,     7,     9,     1,     9,     7,     9,     1,     9,     7,     1,     1,      9,     9,     1,     1,     7,    9,     1,     8,      7,     9],
/*大海水*/ [9,     3,     9,     1,     9,     1,     7,     1,     9,     9,     7,     1,     1,     9,     7,     9,     1,     9,     1,     9,      1,     7,     1,     9,     9,    7,     1,     3,      9,     7]
];

//计算单柱合婚，参数是两个甲子序号
function GetDanZhuHeHun(jzNan, jzNv)
{
    //是否同阴阳
    var isYiXing;
    if( (jzNan%2) != (jzNv%2) )//模2不同
    {
        isYiXing = 1; //异阴阳，有加分
    }
    else
    {
        isYiXing = 0; //同阴阳
    }
    //纳音编号，共30个
    var nyNan = Math.floor(jzNan / 2);
    var nyNv = Math.floor( jzNv / 2 );
    //计算分数
    var score = NaYinHeHunBiao[nyNan][nyNv] + isYiXing;
    return score;
}

//整个排盘文本
var AllText = document.getElementById("AllText");
//计算合婚排盘
function CalcHeHunPanPai()
{
    //提取男方生日信息
    var myJD = JD;
    myJD.Y = Number(nanYear.value);
    myJD.M = Number(nanMonth.value);
    myJD.D = Number(nanDay.value);
    myJD.h = Number(nanHour.value);
    myJD.m = Number(nanMinute.value);
    myJD.s = 30;  //默认是30秒的排盘
    //男命出生儒略日
    var birthNan = myJD.toJD();
    //提取女方生日信息
    myJD.Y = Number(nvYear.value);
    myJD.M = Number(nvMonth.value);
    myJD.D = Number(nvDay.value);
    myJD.h = Number(nvHour.value);
    myJD.m = Number(nvMinute.value);
    myJD.s = 30;  //默认30秒
    var birthNv = myJD.toJD();

    //通用排盘函数，参数是出生的普通时间儒略日、性别、出生地经度、是否真太阳
    //返回 bzpp 对象
    var bzppNan =  CalcBaZiObject(birthNan, "男", 120, 0);//男命八字
    var bzppNv = CalcBaZiObject(birthNv, "女", 120, 0);//女命八字
    //
    //判断是否需要绘图
    var bDraw = Number( document.getElementById("sDrawPic").value );
    //console.log(syCanvas); 
    //八字合婚
    AllText.innerHTML = GetHeHunHTML(bzppNan, bzppNv
            , bDraw, syCanvas); //后两个参数表示 是否绘图

    //执行自动复制到剪贴板，IE9和Chrome支持，火狐测试不行。
    document.execCommand("selectAll");  //全选
    document.execCommand("copy");       //复制
    document.execCommand("unselect");   //不选中 
}
//根据儒略日排盘，返回 bzpp 对象
//八字计算后的对象，时间都是儒略日
//bzpp.JDBirth 普通出生时间
//bzpp.JDBirthZTY 出生时间真太阳时
//bzpp.Gender  性别，男或女
//bzpp.JingDuBirth  出生地经度
//bzpp.IsUseZTY       使用真太阳时排盘

//bzpp.iNianJZ  //八字年柱甲子序号
//bzpp.iYueJZ  //八字月柱甲子序号
//bzpp.iRiJZ  //八字日柱甲子序号
//bzpp.iShiJZ  //八字时柱甲子序号

//bzpp.iTaiYuan 胎元
//bzpp.iMingGong 命宫

//bzpp.JQMing0  //前一个节气名称
//bzpp.JQJD0    //前一个节气儒略日
//bzpp.JQMing1  //后一个节气名称
//bzpp.JQJD1    //后一个节气儒略日
//bzpp.DaYunJD  //大运起运的儒略日
//bzpp.isNiDaYun //是否大运逆序排列
function GetGaoJiBaZiJianPai(bzpp)   //获取高级八字简排
{
    //字符串
    var strResult = "";
    var strTemp = "";
    var birthJD = bzpp.JDBirth; //不用真太阳
    //时间
    var myDD = JD.DD(birthJD);
    if( bzpp.Gender == "女" )
    {
        strTemp = "女命甲子高级排盘：<br>";
    }
    else
    {
        strTemp = "男命甲子高级排盘：<br>";
    }
    strResult += strTemp;
    //出生时间
    strTemp = "出生公历：" + String(myDD.Y) + "年"
        + String(myDD.M) + "月"
        + String(myDD.D) + "日"
        + String(myDD.h) + "时"
        + String(myDD.m) + "分，"
        +  WeekDays[ GetiDayOfWeek(birthJD) ]  ;
    //真生肖
    strTemp += "， 真生肖：<b>" + DZShengXiao[bzpp.iNianJZ%12] + "</b>";
    strResult += strTemp;
    strResult += "<br>";
    //农历
    //出生农历，0点是今天的子时，23点后是明天的子时，要区分
    var theOB;
    if(myDD.h >= 23)//农历时间，23点后算下一天
    {
        theOB = GetJDtoNongLiOB(birthJD + 1);
    }
    else
    {
        theOB = GetJDtoNongLiOB(birthJD);
    }
    strTemp = "出生农历：" + theOB.Lyear3 + "年 "
              + theOB.Lleap + theOB.Lmc + "月 "
              + theOB.Ldc + "日 "
              + DiZhi[ (Math.floor((myDD.h+1)/2 )) % 12 ] + "时"
              + " （黄帝" + String( theOB.Lyear0 + 1984 + 2698 ) + "年）";
    //console.log( myDD.h );
    strResult += strTemp;
    strResult += "<br>";
    strResult += "<br>";
    //八字    
    if( "女" ==  bzpp.Gender)
    {
        strTemp = "坤造" + SpaceEN2;
        strTemp += GetBoldText(GetFuchsiaText(JiaZi[bzpp.iNianJZ])) + SpaceEN2 + SpaceEN2 + SpaceEN2
        +  GetBoldText(GetFuchsiaText(JiaZi[bzpp.iYueJZ]))  + SpaceEN2 + SpaceEN2 + SpaceEN2
        +  GetBoldText(GetFuchsiaText(JiaZi[bzpp.iRiJZ]))  + SpaceEN2 + SpaceEN2 + SpaceEN2
        +  GetBoldText(GetFuchsiaText(JiaZi[bzpp.iShiJZ])) ;
    }
    else
    {
        strTemp = "乾造" + SpaceEN2;
        strTemp += GetBoldText(GetBlueText(JiaZi[bzpp.iNianJZ])) + SpaceEN2 + SpaceEN2 + SpaceEN2
        + GetBoldText(GetBlueText(JiaZi[bzpp.iYueJZ])) + SpaceEN2 + SpaceEN2 + SpaceEN2
        + GetBoldText(GetBlueText(JiaZi[bzpp.iRiJZ])) + SpaceEN2 + SpaceEN2 + SpaceEN2
        + GetBoldText(GetBlueText(JiaZi[bzpp.iShiJZ])) ;
    }
    strTemp += SpaceEN2 + GetRiKongWang( bzpp.iRiJZ );
    strResult += strTemp;
    strResult += "<br>";
    //地支藏干
    strTemp = "藏干" + SpaceEN2;
    strTemp +=  SpaceEN2 + GetDiZhiCangGan( bzpp.iNianJZ % 12) + SpaceEN2
        + SpaceEN2 + GetDiZhiCangGan( bzpp.iYueJZ % 12) + SpaceEN2
        + SpaceEN2 + GetDiZhiCangGan( bzpp.iRiJZ % 12) + SpaceEN2
        + SpaceEN2 + GetDiZhiCangGan( bzpp.iShiJZ % 12);
    strResult += strTemp;
    strResult += "<br>";
    //纳音
    strTemp = "纳音" + SpaceEN2;
    strTemp +=  GetBlackText( NaYin[bzpp.iNianJZ] ) + SpaceEN2 + SpaceEN2
    +  GetBlackText( NaYin[bzpp.iYueJZ] ) + SpaceEN2 + SpaceEN2
    +  GetBlackText( NaYin[bzpp.iRiJZ] ) + SpaceEN2 + SpaceEN2
    +  GetBlackText( NaYin[bzpp.iShiJZ] ) ;
    strResult += strTemp;
    strResult += "<br>";
    strResult += "<br>";
    //大运计算
    //计算起运甲子序号
    var iQiYunJZ;
    var iYunDelta = 0;  //大运顺行是 +1，逆行是 -1
    if( 0 == bzpp.isNiDaYun )//顺行
    {
        iQiYunJZ = (bzpp.iYueJZ + 1 + 60) % 60;
        iYunDelta = 1;
    }
    else//逆行
    {
        iQiYunJZ = (bzpp.iYueJZ - 1 + 60) % 60;
        iYunDelta = -1;
    }
    //起年公历年、起年甲子数
    var qiyunGLNian = myDD.Y ;
    //var iQiYunGLNianJZ = GetNianJiaZiShu(qiyunGLNian);
    //开始排大运
    var strDaYunJiaZi = "大运" + SpaceEN2;
    var strDaYunNaYin = "纳音" + SpaceEN2 ;
    var strDaYunZhouSui = "周岁" + SpaceEN2 + SpaceEN2;
    var strDaYunQiNian = "起年" + SpaceEN2 ;
    //var strDaYunZhiNian = "止年" + SpaceEN2 ;
    var arrayDaYunJiaZi = new Array(8); //八步大运的甲子数，5步循环
    for(var i=0; i<8; i++)//计算大运信息字符串
    {
        //5 步 大运循环，12年换大运
        arrayDaYunJiaZi[i] = (iQiYunJZ + (i%5)*iYunDelta + 60) % 60;
        strDaYunJiaZi += JiaZi[ arrayDaYunJiaZi[i] ] + SpaceEN2 + SpaceEN2;
        strDaYunNaYin += NaYin[ arrayDaYunJiaZi[i] ] + SpaceEN2;
        strDaYunZhouSui += String( 0 + i * 12) + SpaceEN2 + SpaceEN2 + SpaceEN2;
        strDaYunQiNian += String( qiyunGLNian + i * 12) + SpaceEN2 + SpaceEN2;
        //strDaYunZhiNian += String( qiyunGLNian + 11 + i * 12) + SpaceEN2 + SpaceEN2;
    }
    //添加到结果串
    strResult += GetRedText(strDaYunJiaZi) + "<br>" ;
    strResult += strDaYunNaYin + "<br>" ;
    strResult += strDaYunZhouSui + "<br>" ;
    strResult += strDaYunQiNian + "<br>" ;
    //
    return strResult;
}

//计算男女八字合婚的字符串
function GetHeHunHTML(bzppNan, bzppNv, bDraw, syCanvas)//排盘不用真太阳
{
    //结果字符串
    var strResult =  "<div style=\"margin-left: 55px;margin-right: 55px; font-family: 宋体;\">"; 
    var strTemp = "";
    //男命信息
    strResult += GetGaoJiBaZiJianPai(bzppNan); 
    strResult += "<br>";
    
    //女命信息
    strResult += GetGaoJiBaZiJianPai(bzppNv); 
    strResult += "<br>";
    
    //计算合婚分数
    var scoreAll = GetYuanJuHeHunScore(bzppNan, bzppNv);
    //alert( scoreAll );
    strResult += GetSkyBlueText("********************");
    //显示分数    
    strTemp = "<h3>"
    + GetBoldText( GetRedText( "合婚指数："  + String(scoreAll)) )
    + "</h3>" ;
    strResult += strTemp;
    strResult += GetSkyBlueText("********************");
    strResult += "<br>";
    //合婚描述，55分加5分就算平常夫妻
    var hhid = Math.floor( (scoreAll+5) /20.0);
    strResult += ArrayHeHunResult[hhid];
    strResult += "<br>";
    if( 4 == scoreAll)
    {
        strResult += "四柱八字完全相同，无缘。<br>" ;
    }
    strResult += "<br>";
    //计算运势匹配指数
    var ysHeHun = CalcYunShiHeHunObject(bzppNan, bzppNv);
    strTemp = "运势匹配度：<b>" + String( ysHeHun.score )
            + SpaceEN2 + SpaceEN2
            + ArrayYunShiResult[ Math.floor( ysHeHun.score/20.0 ) ]
            + "</b>" ;
    strResult += strTemp;
    strResult += "<br>";
    //计算原句静态和运势动态综合分
    //原句占100分，运势占 100 分，综合除以2
    //运势匹配度没有满分的，其实占不到100分，最多大概 80分
    var scoreFinal = (scoreAll + ysHeHun.score*100/120 ) / 2;
    scoreFinal = Math.floor( scoreFinal + 0.5 );
    if( scoreFinal > 100 )
    {
        scoreFinal = 100;
    }
    strTemp = "动静综合分：<b>" + String( scoreFinal )
            + SpaceEN2 + SpaceEN2
            + ArrayYunShiResult[ Math.floor( scoreFinal/20.0 ) ]
            + "</b>" ;
    strResult += strTemp;
    strResult += "<br>";    
    strResult += "<br>";    
    //补上末尾的标签
    strResult += "</div>";
    
     //绘图
    var painter = syCanvas.getContext("2d");
    //console.log(painter);
    if( (1==bDraw) && painter ) //判断是否绘图、有无画布
    {
        syCanvas.width = 640;   //扩大画布
        syCanvas.height = 600;
        //画运势合婚图
        DrawYunShiHeHun(ysHeHun, painter);
    }
    
    //返回
    return strResult;
}

//计算原局合婚分数 0 到 120 分
function GetYuanJuHeHunScore(bzppNan, bzppNv)
{
    //年柱
    var scNian = GetDanZhuHeHun(bzppNan.iNianJZ, bzppNv.iNianJZ);
    //月柱
    var scYue = GetDanZhuHeHun(bzppNan.iYueJZ, bzppNv.iYueJZ);
    //日柱
    var scRi = GetDanZhuHeHun(bzppNan.iRiJZ, bzppNv.iRiJZ);
    //时柱
    var scShi = GetDanZhuHeHun(bzppNan.iShiJZ, bzppNv.iShiJZ);
    //保存合婚指数
    var scoreAll = 0;
    var fourSame = 0;    //四柱相同
    //判断年柱、日柱是否有不一样的甲子数
    if( (bzppNan.iNianJZ != bzppNv.iNianJZ)
        || (bzppNan.iRiJZ != bzppNv.iRiJZ) )
    {
        //年柱、日柱有不同的，正常四柱合婚
        scoreAll = scNian * 4 + scYue * 1 + scRi * 6 + scShi * 1;
    }
    else
    {
        //年柱和日柱相同
        //如果月柱不同，计算月、时合婚
        if( bzppNan.iYueJZ != bzppNv.iYueJZ )
        {
            scoreAll = scYue * 4 + scShi * 6;   //月4成，时6成
        }
        else
        {
            //年、月、日都相同
            if( bzppNan.iShiJZ != bzppNv.iShiJZ )//如果时柱不同，计算时柱合婚
            {
                scoreAll = scShi * 10;  //时柱
            }
            else
            {
                //年月日柱四柱相同，无缘
                fourSame = 1;
                scoreAll = 4;
            }//end 时柱判断
        }//end 月柱判断
    }//end 年日判断
    
    //日柱，干合、支合、地支本气暗合加分，4分、4分、3分
    var riganNan = bzppNan.iRiJZ % 10;
    var riganNv = bzppNv.iRiJZ % 10;
    if( (riganNan + 5)%10 == riganNv )
    {
        scoreAll += 4;
        //alert("日干五合。");
    }
    //地合
    var rizhiNan = bzppNan.iRiJZ % 12;
    var rizhiNv = bzppNv.iRiJZ % 12;
    if( rizhiNv == DZLiuHe[rizhiNan] )
    {
        scoreAll += 4;
        //alert("地支六合。");
    }
    //地支本气
    var dzbqNan = DiZhiCangGan[rizhiNan][0];
    var dzbqNv = DiZhiCangGan[rizhiNv][0];
    if( (dzbqNan+5)%10 == dzbqNv )
    {
        scoreAll += 3;
        //alert("地支本气暗合。");
    }
    //见家长分数，年柱纳音与对方日柱纳音，生则加 + 5，克则扣 -5
    //男方年柱纳音五行、日柱纳音五行
    var nanNianWX = NaYinWuXing[ Math.floor( bzppNan.iNianJZ/2 ) ];
    var nanRiWX = NaYinWuXing[ Math.floor( bzppNan.iRiJZ/2 ) ];
    //女方年纳五行和日纳五行
    var nvNianWX = NaYinWuXing[ Math.floor( bzppNv.iNianJZ/2 ) ];
    var nvRiWX = NaYinWuXing[ Math.floor( bzppNv.iRiJZ/2 ) ];
    //见家长的预判，五行
    if( (nanNianWX+2)%5 == nvRiWX
         || (nanNianWX+3)%5 == nvRiWX ) //克
    {
        scoreAll -= 5;
        //alert("男年柱，女日柱，互克");
    }
    else if( (nanNianWX+1)%5 == nvRiWX
         || (nanNianWX+4)%5 == nvRiWX ) //生
    {
        scoreAll += 5;
        //alert("男年柱，女日柱，互生");
    };
    if( (nvNianWX+2)%5 == nanRiWX
         || (nvNianWX+3)%5 == nanRiWX )//克
    {
        scoreAll -= 5;
        //alert("女年柱，男日柱，互克");
    }
    else if( (nvNianWX+1)%5 == nanRiWX
         || (nvNianWX+4)%5 == nanRiWX )//生
    {
        scoreAll += 5;
        //alert("女年柱，男日柱，互生");
    }; 
    
    //上限120
    if( scoreAll > 120 )
    {
        scoreAll = 120;
    };
    //下限 10
    if( scoreAll < 10 )
    {
        scoreAll = 10;
    }
    //四柱完全相同，无缘，写个4分用于返回值判断
    if( 1 == fourSame )
    {
        scoreAll = 4;
    }
    //返回
    return scoreAll;
}
//纳音合婚评语
var ArrayHeHunResult  = 
[	// 0
	"<b>镜花水月</b>。婚缘很差，生活有苦有甜，且行且珍惜。",
	// 1
	"<b>情长缘短</b>。婚缘较差，成婚阻力大，婚后多家庭矛盾，注意调和。",
	// 2
	"<b>喜忧参半</b>。婚缘不佳，成婚有阻力，婚后有家庭矛盾，注意调和。",
	// 3
	"<b>平常夫妻</b>。婚缘一般，可以一块生活。双方只要多包容、信任，家道可以康宁。",
	// 4
	"<b>恩爱夫妻</b>。婚缘较好，伉俪情深。夫妻感情较好，家庭比较和睦。",
	// 5
	"<b>百年好合</b>。十世回眸，三生良缘。夫妻感情很好，家庭和睦。",
	// 6
	"<b>神仙眷侣</b>。百世牵心，千年爱恋。"
];
//运势合婚评语
var ArrayYunShiResult = 
[    
    "很差", // 0-19
    "较差", //20-39
    "中等", //40-59
    "上吉", //60-79
    "极佳", //80-99
    "极佳",  //100
    "极佳"
];

//////////////////////////////////
//ysHeHun.score     综合运势分数
//ysHeHun.startYear 起算年份，共计算60年运势合婚
//ysHeHun.nanArray[60]  起算年份开始，60年男命元神分值
//ysHeHun.nvArray[60]   起算年份开始，60年女命元神分值
//ysHeHun.tongArray[60] 起算年份开始，二人相同积分数，abs正数
//ysHeHun.chaArray[60]  起算年份开始，二人差值积分数，abs正数
//ysHeHun.nanYS   男命元神分值
//ysHeHun.nvYS    女命元神分值
//计算运势合婚
function CalcYunShiHeHunObject(bzppNan, bzppNv)
{
    var ysHeHun = new Object();
    ysHeHun.score = 0;
    ysHeHun.startYear = 0;
    ysHeHun.nanArray = new Array(60);
    ysHeHun.nvArray = new Array(60);
    ysHeHun.tongArray = new Array(60);
    ysHeHun.chaArray = new Array(60);
    ysHeHun.nanYS = 0;
    ysHeHun.nvYS = 0;
    //男方出生时间
    var nanDD = JD.DD( bzppNan.JDBirth );
    var nanBirthYear = nanDD.Y; //男方生年
    //女方出生时间
    var nvDD = JD.DD( bzppNv.JDBirth );
    var nvBirthYear = nvDD.Y;   //女方生年

    //判断谁的年份小，从出生年份大（岁数小）的20周岁开始计算运势合婚指数
    //岁数小的 20岁到80岁，60年时间
    if( nanBirthYear <= nvBirthYear )
    {
        ysHeHun.startYear = nvBirthYear + 20;  //男方先出生，从女方20岁开始
    }
    else
    {
        ysHeHun.startYear = nanBirthYear + 20; //女方先出生，从男方20岁开始
    }
    //男方元神分值对象
    var nanYuanShen = CalcYuanShenQiangDuObject(bzppNan);
    //女方元神分值对象
    var nvYuanShen = CalcYuanShenQiangDuObject(bzppNv);
    //保存两个元神分值
    ysHeHun.nanYS = nanYuanShen.yuanshen;
    ysHeHun.nvYS = nvYuanShen.yuanshen;
    //计算60年
    var sumTong = 0;    //同积分的求和
    var sumCha = 0;     //差积分的求和
    ////////////////////////////////////
    //元神分值 10 到 100，岁运对人影响程序 +-20 到 +-40
    //计算影响程度
    var multiNan = 20 + ((100-nanYuanShen.yuanshen)/90.0) * 20;
    //计算倍率 +-5 放大到 +-40
    multiNan = 2 * multiNan / 10.0;    //岁运打分是+-5分制，下面计算时乘以倍率，得到实际影响分数
    //女方的
    var multiNv = 20 + ((100-nvYuanShen.yuanshen)/90.0) * 20;
    //计算倍率 +-5 放大到 +-40
    multiNv = 2 * multiNv / 10.0;    //岁运打分是+-5分制，下面计算时乘以倍率，得到实际影响分数
    //开始计算
    for(var i=0; i<60; i++)
    {
        //当前年份的数字
        var curYear = ysHeHun.startYear + i;
        //当前年份甲子
        var curYearJZ = GetNianJiaZiShu(curYear);
        
        //男方大运甲子数
        var nanDYJZ = GetGaoJiDaYunJZ( curYear, nanBirthYear, 
            bzppNan.iYueJZ, bzppNan.isNiDaYun );
        //女方大运甲子数
        var nvDYJZ = GetGaoJiDaYunJZ( curYear, nvBirthYear,
            bzppNv.iYueJZ, bzppNv.isNiDaYun );
        //当前男方元神分值
        var curNan = nanYuanShen.yuanshen + 
                multiNan * ( 0.7* GetSuiYunDanYS(nanDYJZ, bzppNan.iRiJZ) + 0.3* GetSuiYunDanYS(curYearJZ, bzppNan.iRiJZ) );
        curNan = Math.floor( curNan+0.5 );   //四舍五入
        //当前女方元神分值
        var curNv = nvYuanShen.yuanshen +
                multiNv * ( 0.7* GetSuiYunDanYS(nvDYJZ, bzppNv.iRiJZ) + 0.3 * GetSuiYunDanYS(curYearJZ, bzppNv.iRiJZ) );
        curNv = Math.floor( curNv+0.5 );   //四舍五入
        ///////////////////////////////
        //限定元神分值在 -30 到 120
        if( curNan > 120 ) curNan = 120;
        if( curNan < -30 ) curNan = -30;
        if( curNv > 120 ) curNv = 120;
        if( curNv < -30 ) curNv = -30;
        //保存到数组
        ysHeHun.nanArray[i] = curNan;
        ysHeHun.nvArray[i] = curNv;
        //计算当前的相同指数和差值指数
        var curTong = 0;
        var curCha = 0;
        //判断正负
        if( (curNan>=0) && (curNv>=0) )//都是正数
        {
            curTong = Math.min( curNan, curNv );    //较小正数是同
            curCha = Math.abs( curNan - curNv );    //差值
        }
        else if(  (curNan<0) && (curNv<0)  ) //都是负数
        {
            curTong =  Math.abs(Math.max( curNan, curNv )); //较大负数，靠近坐标轴的数
            curCha = Math.abs( curNan - curNv );    //差值            
        }
        else//一个正数、一个负数
        {
            curTong = 0;    //正负之间没共同区间
            curCha = Math.abs( curNan - curNv );    //差值   
        }
        //保存到数组
        ysHeHun.tongArray[i] = curTong;
        ysHeHun.chaArray[i] = curCha;
        //求和
        sumTong += curTong;
        sumCha += curCha;
        //本年完毕，计算下一年
        //console.log( "流年 " + JiaZi[curYearJZ] + " 男运 " + JiaZi[nanDYJZ] + " 女运 " + JiaZi[nvDYJZ]);
    }//end for
    
    //两个求和，如果出现意外都小于1，令等于1，防止除0的情况出现
    if( sumTong < 1 )
    {
        sumTong = 1;
    }
    if( sumCha < 1 )
    {
        sumCha = 1;
    }
    //计算运势合婚值 0 到 100 分
    var sc = 100.0 * sumTong / ( sumTong + sumCha );
    ysHeHun.score = Math.floor( sc + 0.5 );    
    return ysHeHun;
}

//根据当前流年，出生流年，八字月柱甲子、大运顺逆，求出当前的大运甲子数
function GetGaoJiDaYunJZ(curYear, birthYear, iYueJZ, isNiDaYun)
{
    //年份差值
    var delta = curYear - birthYear;
    //大运步数
    var steps = Math.floor(delta/12);
    steps = steps%5;
    //计算当前流年对应的大运
    var curDaYunJZ = 0;
    if( 0 == isNiDaYun )//顺运
    {
        curDaYunJZ = (iYueJZ + 1 + steps)%60;
    }
    else//逆大运
    {
        curDaYunJZ = (iYueJZ - 1 - steps + 60)%60;
    }
    //返回
    return curDaYunJZ;
}
//////////////////////////////////
//ysHeHun.score     综合运势分数
//ysHeHun.startYear 起算年份，共计算60年运势合婚
//ysHeHun.nanArray[60]  起算年份开始，60年男命元神分值
//ysHeHun.nvArray[60]   起算年份开始，60年女命元神分值
//ysHeHun.tongArray[60] 起算年份开始，二人相同积分数，abs正数
//ysHeHun.chaArray[60]  起算年份开始，二人差值积分数，abs正数
//ysHeHun.nanYS   男命元神分值
//ysHeHun.nvYS    女命元神分值
//根据运势合婚对象、画布，进行绘制
function DrawYunShiHeHun(ysHeHun, painter)
{
    //尺寸
    var Width = 640;
    var Height = 600;
    //定义原点
    var originX = 40;//40+ 100年*6步进
    var originY = 480;//上限 120分*4步进
    //步进
    var xStep = 10; //60年的*10像素
    var yStep = 4;
    //相同区间颜色
    var colorTong = "#00FA9A";    //绿色
    //差值区间颜色
    var colorCha  = "#FFC0CB";    //粉色
    //男命线条颜色
    var colorNan = "blue";      //蓝色
    //女命线条颜色
    var colorNv = "fuchsia";    //紫红
    ////////////////////////////////////////////
    //岁运画图
    painter.beginPath();
    painter.strokeStyle = "#FF4500" ;//橙红色
    //画60年
    for(var i=0; i<60; i++)
    {
        var curNan = ysHeHun.nanArray[i];
        var curNv = ysHeHun.nvArray[i];
        var curTong = ysHeHun.tongArray[i]; 
        var curCha  = ysHeHun.chaArray[i];
        //如果都是正数
        if( curNan>=0 && curNv>=0 )
        {
            //画相同区间的矩形
            painter.fillStyle = colorTong;
            painter.fillRect(originX + i*xStep, (120-curTong)*yStep, xStep, curTong*yStep );
            //画差异段的矩形框
            painter.fillStyle = colorCha;
            painter.fillRect(originX + i*xStep, (120-curTong-curCha)*yStep, xStep, curCha*yStep ); 
            painter.strokeRect(originX + i*xStep, (120-curTong-curCha)*yStep, xStep, curCha*yStep );       
        }
        else if( curNan<0 && curNv<0 )
        {
            //都是负数
            //画同区间
            painter.fillStyle = colorTong;
            painter.fillRect(originX + i*xStep, originY, xStep, curTong*yStep );
            //画差异段的矩形框
            painter.fillStyle = colorCha;
            painter.fillRect(originX + i*xStep, originY + curTong*yStep, xStep, curCha*yStep );
            painter.strokeRect(originX + i*xStep, originY + curTong*yStep, xStep, curCha*yStep );
        }
        else
        {
            //一个正数，一个负数
            //只有差异的画，从大的分值往下画
            var curMax = Math.max( curNan, curNv );
            //画差值区间，画差异段的矩形框
            painter.fillStyle = colorCha;
            painter.fillRect(originX + i*xStep, (120-curMax)*yStep, xStep, curCha*yStep );
            painter.strokeRect(originX + i*xStep, (120-curMax)*yStep, xStep, curCha*yStep );
        }
    }//end for
    //绘制
    painter.stroke();
    //画流年元神曲线
    painter.beginPath();
    painter.lineWidth = 3;
    painter.strokeStyle = colorNan; //男命
    for(var i=1; i<60; i++)
    {            
        painter.moveTo( originX+ i*xStep - xStep/2, (120 - ysHeHun.nanArray[i-1])*yStep );
        painter.lineTo( originX+ i*xStep + xStep/2, (120 - ysHeHun.nanArray[i])*yStep );
    }
    painter.stroke();
    //女命元神曲线
    painter.beginPath();
    painter.lineWidth = 3;
    painter.strokeStyle = colorNv; 
    for(var i=1; i<60; i++)
    {
        painter.moveTo( originX+ i*xStep - xStep/2, (120 - ysHeHun.nvArray[i-1])*yStep );
        painter.lineTo( originX+ i*xStep + xStep/2, (120 - ysHeHun.nvArray[i])*yStep );
    }    
    painter.stroke();
    //////////////////////////////////////////////
    //画坐标轴和刻度
    painter.beginPath();
    painter.lineWidth = 3;
    painter.strokeStyle = "black";
    painter.fillStyle = "black";
    painter.moveTo(0, originY);
    painter.lineTo(Width, originY);
    painter.moveTo(1, 0);
    painter.lineTo(1, Height);
    //Y轴刻度
    for(var k=0; k<=150; k+=10)//-30分到120分，共150分
    {
        painter.moveTo(0, k*yStep);
        painter.lineTo(10, k*yStep);
        //画文字
        painter.fillText( String(120 - k), 14, k*yStep);
    }
    //X轴刻度
    for(var k=0; k<=60; k+=10)
    {
        painter.moveTo( originX + k*xStep, originY );
        painter.lineTo( originX + k*xStep, originY + 12 );
        //画文字
        painter.fillText( String( k+ysHeHun.startYear ), originX + k*xStep, originY + 24 );
    }    
    //图标题文字
    painter.fillText("运势匹配图（缘深缘浅，绿同红异）", Width/2 -100, Height - 12);
    //绘制路径  
    painter.stroke();
    
    //画小刻度
    painter.beginPath();
    painter.lineWidth = 1;
    for(var k=0; k<=60; k+=1)
    {
        painter.moveTo( originX + k*xStep, originY );
        painter.lineTo( originX + k*xStep, originY + 6 );
    }
    painter.stroke();
    //边框
    painter.lineWidth = 1;
    painter.strokeStyle = "green";
    painter.strokeRect(0,0,Width,Height);
}
