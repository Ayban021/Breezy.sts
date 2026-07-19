// ========================================
// USER DATA
// ========================================

let userData = {
    unlockedRewards: [],
    name: "Alex",
    birthdate: null,

    ageVerified: false,
    privacyConsent: false,
    onboardingComplete: false,

    // Membership
    plan: "free",
    vapeCapConnected: false,

    // Today's usage
    sessions: 0,
    puffs: 0,

    // Goals
    sessionLimit: 10,
    puffLimit: 80,
    streak: 0,

    goalType: "reduce",
    reductionGoal: 25,

    // Rewards
    points: 0,
    totalXP: 0,

    // Preferences
    peerNotifications: true,
    cravingSupport: true,

    // Actual tracking history
    sessionHistory: [],

    // Developer demo mode
    demoMode: false,
    demoBackup: null,
    demoGeneratedAt: null

};

// ========================================
// LOCAL STORAGE
// ========================================

const STORAGE_KEY =
    "breatheFreeUserData";


function saveData() {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(
            userData
        )

    );

}


function loadData() {

    const savedData =

        localStorage.getItem(
            STORAGE_KEY
        );


    if (savedData) {

        const parsedData =

            JSON.parse(
                savedData
            );


        userData = {

            ...userData,

            ...parsedData

        };

    }

}


loadData();

// ========================================
// POINT & XP SYSTEM
// ========================================

function awardPoints(
    amount
) {

    // PRO users receive 2x BreathePoints

    const multiplier =

        userData.plan === "pro"
        ? 2
        : 1;


    const earnedPoints =

        amount *
        multiplier;


    userData.points +=
        earnedPoints;


    // XP remains the same for everyone

    userData.totalXP +=
        amount;


    saveData();


    return earnedPoints;

}

// ========================================
// HOME ELEMENTS
// ========================================

const logButton =
    document.getElementById("logButton");

const logModal =
    document.getElementById("logModal");

const closeModal =
    document.getElementById("closeModal");

const sessionCount =
    document.getElementById("sessionCount");

const puffCount =
    document.getElementById("puffCount");

const sessionProgress =
    document.getElementById("sessionProgress");

const sessionPercentage =
    document.getElementById("sessionPercentage");

const usageStatus =
    document.getElementById("usageStatus");


// ========================================
// LOG SESSION ELEMENTS
// ========================================

const puffInput =
    document.getElementById("puffInput");

const increasePuff =
    document.getElementById("increasePuff");

const decreasePuff =
    document.getElementById("decreasePuff");

const cravingInput =
    document.getElementById("cravingInput");

const cravingValue =
    document.getElementById("cravingValue");

const triggerInput =
    document.getElementById("triggerInput");

const submitSession =
    document.getElementById("submitSession");


let selectedPuffs = 5;


// ========================================
// LOG MODAL
// ========================================

logButton.addEventListener(

    "click",

    function() {

        logModal.classList.remove("hidden");

    }

);


closeModal.addEventListener(

    "click",

    function() {

        logModal.classList.add("hidden");

    }

);


// ========================================
// PUFF COUNTER
// ========================================

increasePuff.addEventListener(

    "click",

    function() {

        selectedPuffs++;

        puffInput.textContent =
            selectedPuffs;

    }

);


decreasePuff.addEventListener(

    "click",

    function() {

        if (selectedPuffs > 1) {

            selectedPuffs--;

            puffInput.textContent =
                selectedPuffs;

        }

    }

);


// ========================================
// CRAVING
// ========================================

cravingInput.addEventListener(

    "input",

    function() {

        cravingValue.textContent =
            cravingInput.value;

    }

);


// ========================================
// LOG SESSION
// ========================================

submitSession.addEventListener(

    "click",

    function() {

        userData.sessions++;

        userData.puffs +=
            selectedPuffs;

        // Save actual session record

        const sessionRecord = {

            id:
                Date.now(),

            timestamp:
                new Date().toISOString(),

            puffs:
                selectedPuffs,

            craving:
                Number(
                    cravingInput.value
                ),

            trigger:
                triggerInput.value

        };


        userData.sessionHistory.push(
            sessionRecord
        );

    setTimeout(() => showRiskPrediction(userData.sessionHistory[userData.sessionHistory.length - 1]), 150);


        saveData();

       const earnedPoints =
            awardPoints(5);


        const selectedTrigger =
            triggerInput.value;


        updateDashboard();
        renderAICoach();


        logModal.classList.add(
            "hidden"
        );


        alert(

            "Session logged!\n\n" +

            "Trigger: " +
            selectedTrigger +

            "\nPuffs: " +
            selectedPuffs +

            "\n\n+5 points for honest tracking!"

        );


        selectedPuffs = 5;

        puffInput.textContent = 5;

        cravingInput.value = 5;

        cravingValue.textContent = 5;

    }

);
// ========================================
// REAL USAGE CALCULATIONS
// ========================================

function isSameDay(
    dateA,
    dateB
) {

    return (

        dateA.getFullYear() ===
        dateB.getFullYear()

        &&

        dateA.getMonth() ===
        dateB.getMonth()

        &&

        dateA.getDate() ===
        dateB.getDate()

    );

}


function calculateTodayUsage() {

    const today =
        new Date();


    const todaySessions =

        userData.sessionHistory.filter(

            function(session) {

                return isSameDay(

                    new Date(
                        session.timestamp
                    ),

                    today

                );

            }

        );


    userData.sessions =
        todaySessions.length;


    userData.puffs =

        todaySessions.reduce(

            function(
                total,
                session
            ) {

                return total +
                    session.puffs;

            },

            0

        );

}
// ========================================
// REPORT SYSTEM
// ========================================

function getSessionsFromDays(
    numberOfDays
) {

    const cutoff =
        new Date();


    cutoff.setDate(

        cutoff.getDate() -
        numberOfDays

    );


    return userData.sessionHistory.filter(

        function(session) {

            return (

                new Date(
                    session.timestamp
                ) >= cutoff

            );

        }

    );

}


function calculateReport(
    numberOfDays
) {

    const sessions =

        getSessionsFromDays(
            numberOfDays
        );


    const totalSessions =
        sessions.length;


    const totalPuffs =

        sessions.reduce(

            function(
                total,
                session
            ) {

                return total +
                    session.puffs;

            },

            0

        );


    const averageCraving =

        sessions.length > 0

        ?

        sessions.reduce(

            function(
                total,
                session
            ) {

                return total +
                    session.craving;

            },

            0

        ) /

        sessions.length

        :

        0;


    return {

        totalSessions:
            totalSessions,

        totalPuffs:
            totalPuffs,

        averageSessions:

            totalSessions /
            numberOfDays,

        averagePuffs:

            totalPuffs /
            numberOfDays,

        averageCraving:

            averageCraving

    };

}

function calculateTriggers(
    numberOfDays
) {

    const sessions =

        getSessionsFromDays(
            numberOfDays
        );


    const triggers = {};


    sessions.forEach(

        function(session) {

            if (
                !triggers[
                    session.trigger
                ]
            ) {

                triggers[
                    session.trigger
                ] = 0;

            }


            triggers[
                session.trigger
            ]++;

        }

    );


    return Object.entries(
        triggers
    ).sort(

        function(a, b) {

            return b[1] - a[1];

        }

    );

}

// ========================================
// UPDATE DASHBOARD
// ========================================

function updateDashboard() {

    calculateTodayUsage();

    const streakElement =
        document.getElementById("streak");

    if (streakElement) {
        streakElement.textContent =
            userData.streak || 0;
    }

    sessionCount.textContent =
        userData.sessions;


    puffCount.textContent =
        userData.puffs;


    let percentage =

        (
            userData.sessions /

            userData.sessionLimit

        ) * 100;


    let visualPercentage =

        Math.min(
            percentage,
            100
        );


    sessionProgress.style.width =

        visualPercentage +

        "%";


    sessionPercentage.textContent =

        Math.round(
            percentage
        ) +

        "%";


    if (
        userData.sessions <
        userData.sessionLimit
    ) {

        usageStatus.textContent =
            "On Track";

        usageStatus.style.background =
            "#d1fae5";

        usageStatus.style.color =
            "#047857";

    }

    else if (
        userData.sessions ===
        userData.sessionLimit
    ) {

        usageStatus.textContent =
            "Limit Reached";

        usageStatus.style.background =
            "#fef3c7";

        usageStatus.style.color =
            "#92400e";

    }

    else {

        usageStatus.textContent =
            "Over Limit";

        usageStatus.style.background =
            "#fee2e2";

        usageStatus.style.color =
            "#b91c1c";

    }

    renderAICoach();


    if (typeof updateAICoach === "function") {
        updateAICoach();
    }

    if (typeof renderRecoveryScore === "function") {
        renderRecoveryScore();
    }
    if (typeof bindCoachButtons === "function") bindCoachButtons();
    if (typeof updateRiskMonitorCard === "function") updateRiskMonitorCard();
    if (typeof bindRiskMonitorButtons === "function") bindRiskMonitorButtons();
    if (typeof renderSmartGoal === "function") renderSmartGoal();
    if (typeof updateAchievements === "function") updateAchievements();
}



// ========================================
// ANALYTICS ENGINE
// ========================================

function getSessionsForLastDays(days) {

    const endDate =
        new Date();

    const startDate =
        new Date(endDate);

    startDate.setDate(
        startDate.getDate() - (days - 1)
    );
    startDate.setHours(
        0, 0, 0, 0
    );

    return userData.sessionHistory.filter(
        session => {

            const sessionDate =
                new Date(
                    session.timestamp
                );

            return (
                sessionDate >= startDate &&
                sessionDate <= endDate
            );

        }
    );

}


function averageOf(values) {

    if (
        !values ||
        !values.length
    ) {
        return 0;
    }

    return values.reduce(
        (sum, value) => sum + value,
        0
    ) / values.length;

}


function getTriggerStats(sessions) {

    const counts = {};

    sessions.forEach(
        session => {

            const trigger =
                session.trigger || "Unknown";

            counts[trigger] =
                (counts[trigger] || 0) + 1;

        }
    );

    return Object.entries(counts)
        .map(
            ([trigger, count]) => ({
                trigger,
                count,
                percentage: sessions.length
                    ? Math.round(
                        (count / sessions.length) * 100
                    )
                    : 0
            })
        )
        .sort(
            (a, b) => b.count - a.count
        );

}


function getHourlyStats(sessions) {

    const counts = Array(24).fill(0);

    sessions.forEach(
        session => {
            const hour =
                new Date(
                    session.timestamp
                ).getHours();
            counts[hour]++;
        }
    );

    return counts;

}


function getDayStats(sessions) {

    const labels = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    const counts = Array(7).fill(0);

    sessions.forEach(
        session => {
            counts[
                new Date(
                    session.timestamp
                ).getDay()
            ]++;
        }
    );

    return labels.map(
        (label, index) => ({
            label,
            count: counts[index]
        })
    );

}


function calculateCurrentStreak() {

    const seenDays =
        new Set(
            userData.sessionHistory.map(
                session =>
                    new Date(
                        session.timestamp
                    ).toDateString()
            )
        );

    let streak = 0;
    const cursor = new Date();
    cursor.setHours(0, 0, 0, 0);

    while (
        seenDays.has(
            cursor.toDateString()
        )
    ) {
        streak++;
        cursor.setDate(
            cursor.getDate() - 1
        );
    }

    return streak;

}


function analyzeUsage(days = 30) {

    const sessions =
        getSessionsForLastDays(days);

    const dailyCounts = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (
        let offset = days - 1;
        offset >= 0;
        offset--
    ) {
        const day = new Date(today);
        day.setDate(day.getDate() - offset);
        const label = day.toDateString();
        dailyCounts.push(
            sessions.filter(
                session =>
                    new Date(
                        session.timestamp
                    ).toDateString() === label
            ).length
        );
    }

    const totalSessions = sessions.length;
    const totalPuffs = sessions.reduce(
        (sum, session) =>
            sum + Number(session.puffs || 0),
        0
    );
    const averageCraving = averageOf(
        sessions.map(
            session =>
                Number(session.craving || 0)
        )
    );
    const triggerStats = getTriggerStats(sessions);
    const hourlyStats = getHourlyStats(sessions);
    const dayStats = getDayStats(sessions);
    const peakHour = hourlyStats.indexOf(
        Math.max(...hourlyStats)
    );
    const peakDay = dayStats.slice().sort(
        (a, b) => b.count - a.count
    )[0] || { label: "None", count: 0 };

    const midpoint = Math.ceil(dailyCounts.length / 2);
    const firstAverage = averageOf(dailyCounts.slice(0, midpoint));
    const secondAverage = averageOf(dailyCounts.slice(midpoint));

    const reductionPercent =
        firstAverage > 0
            ? Math.max(
                0,
                Math.round(
                    ((firstAverage - secondAverage) / firstAverage) * 100
                )
            )
            : 0;

    const weekdaySessions = sessions.filter(
        session => {
            const day = new Date(session.timestamp).getDay();
            return day >= 1 && day <= 5;
        }
    ).length;

    const weekendSessions = sessions.length - weekdaySessions;
    const eveningSessions = sessions.filter(
        session => {
            const hour = new Date(session.timestamp).getHours();
            return hour >= 18 && hour <= 23;
        }
    ).length;
    const highCravingSessions = sessions.filter(
        session => Number(session.craving || 0) >= 8
    ).length;

    return {
        days,
        sessions,
        totalSessions,
        totalPuffs,
        averageSessionsPerDay: Number((totalSessions / days).toFixed(1)),
        averagePuffsPerSession: Number(
            (totalSessions ? totalPuffs / totalSessions : 0).toFixed(1)
        ),
        averageCraving: Number(averageCraving.toFixed(1)),
        currentStreak: calculateCurrentStreak(),
        triggerStats,
        topTrigger: triggerStats[0] || {
            trigger: "None",
            count: 0,
            percentage: 0
        },
        hourlyStats,
        dayStats,
        peakHour,
        peakDay,
        dailyCounts,
        weekdaySessions,
        weekendSessions,
        eveningPercentage: sessions.length
            ? Math.round((eveningSessions / sessions.length) * 100)
            : 0,
        highCravingPercentage: sessions.length
            ? Math.round((highCravingSessions / sessions.length) * 100)
            : 0,
        goalAdherence: days
            ? Math.round(
                dailyCounts.filter(
                    count => count <= userData.sessionLimit
                ).length / days * 100
            )
            : 0,
        reductionPercent
    };

}


function buildAICoachInsight() {

    const analytics14 = analyzeUsage(14);
    const analytics7 = analyzeUsage(7);

    let headline = "Keep going—you’ve got this.";
    let body = "Your Coach will highlight the strongest pattern in your recent logs.";
    let action = "Open Progress for more detail";
    let tone = "Coach";
    let priority = "Moderate";
    let actionMode = "progress";

    if (analytics14.totalSessions === 0) {
        headline = "Start with one honest log.";
        body = "Once you log sessions, Coach can spot your main triggers, timing patterns, and progress trends.";
        action = "Log one session to begin";
        tone = "Getting started";
        priority = "Low";
        actionMode = "progress";
    }

    else if (
        analytics14.topTrigger.trigger === "Stress" ||
        analytics14.topTrigger.trigger === "Academic Pressure"
    ) {
        headline = `${analytics14.topTrigger.trigger} is leading your recent sessions.`;
        body = `In the last 14 days, ${analytics14.topTrigger.trigger.toLowerCase()} accounted for ${analytics14.topTrigger.percentage}% of your sessions. Try opening SOS or a breathing exercise before the evening rush.`;
        action = "Turn on evening SOS reminders";
        tone = "Trigger pattern";
        priority = analytics14.topTrigger.percentage >= 45 ? "High" : "Medium";
        actionMode = analytics14.topTrigger.percentage >= 45 ? "sos" : "progress";
    }

    else if (analytics14.eveningPercentage >= 45) {
        headline = "Most of your sessions happen in the evening.";
        body = `About ${analytics14.eveningPercentage}% of your recent sessions happened after 6 PM. That usually means your highest-risk window is after classes and before bed.`;
        action = "Open Breathe before leaving campus";
        tone = "Timing pattern";
        priority = analytics14.eveningPercentage >= 60 ? "High" : "Medium";
        actionMode = analytics14.eveningPercentage >= 60 ? "sos" : "progress";
    }

    else if (
        analytics14.peakHour >= 16 &&
        analytics14.peakHour <= 20 &&
        analytics14.weekdaySessions > analytics14.weekendSessions
    ) {
        headline = "Your pattern looks school-day driven.";
        body = `Your busiest hour is around ${analytics14.peakHour}:00, which suggests vaping often happens after class or during your late-afternoon break.`;
        action = "Use a 5-minute delay after class";
        tone = "School day pattern";
        priority = "Medium";
        actionMode = "progress";
    }

    else if (analytics14.highCravingPercentage >= 25) {
        headline = "High cravings are showing up often.";
        body = `Roughly ${analytics14.highCravingPercentage}% of sessions had cravings at 8 or higher. A short delay or breathing exercise may help interrupt the urge.`;
        action = "Try a breathing break first";
        tone = "Craving pattern";
        priority = "High";
        actionMode = "sos";
    }

    else if (analytics14.reductionPercent >= 15) {
        headline = "You’re trending down nicely.";
        body = `Compared with earlier in the same period, your sessions are down by ${analytics14.reductionPercent}%. That is a strong sign your plan is working.`;
        action = "Keep your current goal";
        tone = "Progress pattern";
        priority = "Positive";
        actionMode = "progress";
    }

    else if (
        analytics7.averageSessionsPerDay <
        analytics14.averageSessionsPerDay
    ) {
        headline = "This week is lighter than your recent average.";
        body = `Your current 7-day pace is ${analytics7.averageSessionsPerDay} sessions/day, below the recent 14-day average of ${analytics14.averageSessionsPerDay}.`;
        action = "Lock in the momentum";
        tone = "Momentum";
        priority = "Positive";
        actionMode = "progress";
    }

    else {
        headline = "Your routine is becoming more predictable.";
        body = `Coach sees your strongest pattern around ${analytics14.peakHour}:00 on ${analytics14.peakDay.label.toLowerCase()}. That makes it easier to plan support ahead of time.`;
        action = "Prep support for your risk window";
        tone = "Pattern detected";
        priority = "Moderate";
        actionMode = "progress";
    }

    return {
        headline,
        body,
        action,
        tone,
        priority,
        actionMode,
        analytics14,
        analytics7
    };

}


function renderAICoach() {

    const insight = buildAICoachInsight();

    const homeHeadline = document.getElementById("homeCoachHeadline");
    const homeBody = document.getElementById("homeCoachBody");
    const homeAction = document.getElementById("homeCoachAction");

    const progressLabel = document.getElementById("progressCoachLabel");
    const progressHeadline = document.getElementById("progressCoachHeadline");
    const progressBody = document.getElementById("progressCoachBody");
    const progressAction = document.getElementById("progressCoachAction");

    if (homeHeadline) homeHeadline.textContent = insight.headline;
    if (homeBody) homeBody.textContent = insight.body;
    if (homeAction) {
        homeAction.textContent = insight.action;
        homeAction.dataset.actionMode = insight.actionMode;
    }

    if (progressLabel) {
        progressLabel.textContent =
            userData.plan === "pro"
            ? "TODAY'S INSIGHT • PRO"
            : "TODAY'S INSIGHT";
    }
    if (progressHeadline) progressHeadline.textContent = insight.headline;
    if (progressBody) progressBody.textContent = insight.body;
    if (progressAction) {
        progressAction.textContent = `${insight.tone} • ${insight.priority}`;
        progressAction.dataset.actionMode = insight.actionMode;
    }

    bindCoachActions();

}


function bindCoachActions() {

    const homeAction = document.getElementById("homeCoachAction");
    const progressAction = document.getElementById("progressCoachAction");

    if (homeAction && !homeAction.dataset.bound) {
        homeAction.dataset.bound = "true";
        homeAction.addEventListener("click", handleCoachActionClick);
    }

    if (progressAction && !progressAction.dataset.bound) {
        progressAction.dataset.bound = "true";
        progressAction.addEventListener("click", handleCoachActionClick);
    }

}


function handleCoachActionClick(event) {

    const actionMode =
        event.currentTarget.dataset.actionMode || "progress";

    if (actionMode === "sos") {
        if (sosButton) {
            sosButton.click();
            return;
        }
    }

    navigateToPage("progressPage");

}


// ========================================
// PAGE NAVIGATION
// ========================================

const navItems =
    document.querySelectorAll(
        ".nav-item"
    );


const pages =
    document.querySelectorAll(
        ".page"
    );

let currentPage =
    document.querySelector(
        ".page.active-page"
    )?.id || "homePage";


function navigateToPage(
    pageId
) {
    const targetPage =
        document.getElementById(
            pageId
        );


    if (!targetPage) {

        alert(
            "This feature is coming soon!"
        );

        return;

    }

    currentPage = pageId;

    if (pageId === "progressPage") {
        updatePlanAccess();
        if (userData.plan === "pro") {
            updateDynamicReport();
            renderAICoach();
        }
    }


    pages.forEach(

        function(page) {

            page.classList.remove(
                "active-page"
            );

        }

    );


    navItems.forEach(

        function(item) {

            item.classList.remove(
                "active"
            );

        }

    );


    targetPage.classList.add(
        "active-page"
    );
    // Refresh rewards whenever
    // the Rewards page is opened

    if (
        pageId ===
        "rewardsPage"
    ) {

        updateRewards();

    }

    if (
    pageId ===
    "profilePage"
) {

    tempSessionLimit =
        userData.sessionLimit;


    tempPuffLimit =
        userData.puffLimit;


    profileSessionLimit.textContent =
        tempSessionLimit;


    profilePuffLimit.textContent =
        tempPuffLimit;


    reductionGoalSlider.value =
        userData.reductionGoal;


    reductionGoalValue.textContent =

        userData.reductionGoal +

        "%";


    peerNotificationToggle.checked =
        userData.peerNotifications;


    cravingSupportToggle.checked =
        userData.cravingSupport;

}

    const matchingNav =

        document.querySelector(

            '.nav-item[data-page="' +

            pageId +

            '"]'

        );


    if (matchingNav) {

        matchingNav.classList.add(
            "active"
        );

    }


    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}


navItems.forEach(

    function(navItem) {

        navItem.addEventListener(

            "click",

            function() {

                navigateToPage(

                    navItem.dataset.page

                );

            }

        );

    }

);


// Home partner shortcut

const peerShortcuts =

    document.querySelectorAll(
        ".go-to-peers"
    );


peerShortcuts.forEach(

    function(button) {

        button.addEventListener(

            "click",

            function() {

                navigateToPage(
                    "peersPage"
                );

            }

        );

    }

);


// ========================================
// DYNAMIC REPORT SYSTEM
// ========================================
const usageMetric = document.getElementById("usageMetric");
const weeklyAverage = document.getElementById("weeklyAverage");
const reportPeriodButtons = document.querySelectorAll(".report-period-button");
const dynamicUsageChart = document.getElementById("dynamicUsageChart");
const dynamicTriggerList = document.getElementById("dynamicTriggerList");
let selectedReportPeriod = 7;

function getSessionsBetween(startDate, endDate) {
    return userData.sessionHistory.filter(session => {
        const d = new Date(session.timestamp);
        return d >= startDate && d < endDate;
    });
}

function getPeriodData(numberOfDays, offset = 0) {
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - numberOfDays * offset);
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - numberOfDays);
    return getSessionsBetween(startDate, endDate);
}

function summarizeSessions(sessions, numberOfDays) {
    const totalSessions = sessions.length;
    const totalPuffs = sessions.reduce((t,s) => t + Number(s.puffs || 0), 0);
    const cravingTotal = sessions.reduce((t,s) => t + Number(s.craving || 0), 0);
    return { totalSessions, totalPuffs, averageCraving: totalSessions ? cravingTotal/totalSessions : 0, averageSessions: totalSessions/numberOfDays };
}

function calculatePercentageChange(current, previous) { return previous === 0 ? null : ((current-previous)/previous)*100; }
function updateChangeIndicator(element, change) {
    element.classList.remove("positive-change","negative-change","neutral-change");
    if (change === null) { element.textContent="No previous data"; element.classList.add("neutral-change"); return; }
    if (change === 0) { element.textContent="No change"; element.classList.add("neutral-change"); return; }
    const n=Math.abs(Math.round(change)); element.textContent=(change<0?"↓ ":"↑ ")+n+"% vs previous period";
    element.classList.add(change<0?"positive-change":"negative-change");
}

function generateChartData(numberOfDays) {
    const data=[];
    for(let i=numberOfDays-1;i>=0;i--){
        const date=new Date(); date.setHours(0,0,0,0); date.setDate(date.getDate()-i);
        const nextDate=new Date(date); nextDate.setDate(nextDate.getDate()+1);
        const sessions=getSessionsBetween(date,nextDate);
        data.push({date,sessions:sessions.length,puffs:sessions.reduce((t,s)=>t+Number(s.puffs||0),0)});
    }
    return data;
}

function renderUsageChart() {
    if(!dynamicUsageChart || !usageMetric) return;
    const metric=usageMetric.value, chartData=generateChartData(selectedReportPeriod);
    dynamicUsageChart.innerHTML="";
    const values=chartData.map(d=>d[metric]), maxValue=Math.max(...values,1);
    chartData.forEach(day=>{
        const column=document.createElement("div"); column.className="dynamic-chart-column";
        const value=day[metric];
        const valueLabel=document.createElement("span"); valueLabel.className="dynamic-chart-value"; valueLabel.textContent=value;
        const bar=document.createElement("div"); bar.className="dynamic-chart-bar"; bar.style.height=Math.max((value/maxValue)*100,2)+"%";
        const label=document.createElement("span"); label.className="dynamic-chart-label";
        label.textContent=selectedReportPeriod===1?"Today":selectedReportPeriod===7?day.date.toLocaleDateString("en-US",{weekday:"short"}):day.date.getDate();
        column.append(valueLabel,bar,label); dynamicUsageChart.appendChild(column);
    });
    const avg=values.reduce((a,b)=>a+b,0)/selectedReportPeriod;
    if(weeklyAverage) weeklyAverage.textContent=avg.toFixed(1)+(metric==="sessions"?" sessions/day":" puffs/day");
}

function renderTriggerAnalysis() {
    if(!dynamicTriggerList) return;
    const triggerData=calculateTriggers(selectedReportPeriod); dynamicTriggerList.innerHTML="";
    if(!triggerData.length){ dynamicTriggerList.innerHTML='<p class="empty-report-message">Log more sessions to discover your most common triggers.</p>'; return; }
    const total=triggerData.reduce((t,x)=>t+x[1],0);
    triggerData.slice(0,4).forEach(([name,count])=>{
        const pct=Math.round(count/total*100), item=document.createElement("div"); item.className="trigger-item";
        item.innerHTML='<div class="trigger-info"><span>'+name+'</span><span>'+pct+'%</span></div><div class="progress-bar"><div class="trigger-fill" style="width:'+pct+'%"></div></div>';
        dynamicTriggerList.appendChild(item);
    });
}

function updateDynamicReport() {
    const current=summarizeSessions(getPeriodData(selectedReportPeriod,0),selectedReportPeriod);
    const previous=summarizeSessions(getPeriodData(selectedReportPeriod,1),selectedReportPeriod);
    document.getElementById("reportSessions").textContent=current.totalSessions;
    document.getElementById("reportPuffs").textContent=current.totalPuffs;
    document.getElementById("reportCraving").textContent=current.averageCraving.toFixed(1);
    document.getElementById("reportDailyAverage").textContent=current.averageSessions.toFixed(1);
    updateChangeIndicator(document.getElementById("sessionChange"),calculatePercentageChange(current.totalSessions,previous.totalSessions));
    updateChangeIndicator(document.getElementById("puffChange"),calculatePercentageChange(current.totalPuffs,previous.totalPuffs));
    renderUsageChart(); renderTriggerAnalysis();
}

reportPeriodButtons.forEach(button=>button.addEventListener("click",()=>{
    selectedReportPeriod=Number(button.dataset.period);
    reportPeriodButtons.forEach(b=>b.classList.remove("active-period")); button.classList.add("active-period");
    const title=document.getElementById("reportPeriodTitle"), comp=document.getElementById("reportComparisonLabel"), chartTitle=document.getElementById("usageChartTitle");
    if(selectedReportPeriod===1){title.textContent="Today";comp.textContent="vs. Yesterday";chartTitle.textContent="Today's Usage";}
    else if(selectedReportPeriod===7){title.textContent="This Week";comp.textContent="vs. Last Week";chartTitle.textContent="Weekly Usage";}
    else{title.textContent="This Month";comp.textContent="vs. Last Month";chartTitle.textContent="Monthly Usage";}
    updateDynamicReport();
}));
if(usageMetric) usageMetric.addEventListener("change",renderUsageChart);

// ========================================
// PEER ENCOURAGEMENT
// ========================================

const encouragePartner =

    document.getElementById(
        "encouragePartner"
    );


const partnerMessage =

    document.getElementById(
        "partnerMessage"
    );


encouragePartner.addEventListener(

    "click",

    function() {

        const earnedPoints =
            awardPoints(10);


        encouragePartner.textContent =
            "✓ Encouragement Sent";


        encouragePartner.disabled =
            true;


        partnerMessage.textContent =

            'You sent Miguel: "Keep it up! We can do this together! 💚"';


        alert(

            "Encouragement sent to Miguel!\n\n" +

            "+10 points for supporting a peer."

        );

    }

);


// ========================================
// ACTIVITY CHEERS
// ========================================

const cheerButtons =

    document.querySelectorAll(
        ".cheer-button"
    );


cheerButtons.forEach(

    function(button) {

        button.addEventListener(

            "click",

            function() {

                if (
                    button.classList.contains(
                        "cheered"
                    )
                ) {

                    return;

                }


                button.classList.add(
                    "cheered"
                );


                button.textContent =
                    "✓";


                const earnedPoints =
                    awardPoints(10);


                alert(

                    "You cheered for " +

                    button.dataset.name +

                    "!\n\n+10 points for supporting your community."

                );

            }

        );

    }

);


// ========================================
// SOS CRAVING SUPPORT
// ========================================

const sosButton =
    document.getElementById(
        "sosButton"
    );


const sosModal =
    document.getElementById(
        "sosModal"
    );


const closeSosModal =
    document.getElementById(
        "closeSosModal"
    );


const breathingButton =
    document.getElementById(
        "breathingButton"
    );


const delayButton =
    document.getElementById(
        "delayButton"
    );


const messagePartnerButton =
    document.getElementById(
        "messagePartnerButton"
    );


const supportResult =
    document.getElementById(
        "supportResult"
    );


sosButton.addEventListener(

    "click",

    function() {


        if (
            !userData.cravingSupport
        ) {

            alert(

                "Craving Support is currently disabled.\n\n" +

                "You can enable it again from Profile & Goals."

            );

            return;

        }


        supportResult.classList.add(
            "hidden"
        );


        sosModal.classList.remove(
            "hidden"
        );

    }

);


closeSosModal.addEventListener(

    "click",

    function() {

        sosModal.classList.add(
            "hidden"
        );

    }

);


// ========================================
// BREATHING SUPPORT
// ========================================

breathingButton.addEventListener(

    "click",

    function() {

        supportResult.classList.remove(
            "hidden"
        );


        supportResult.innerHTML =

            "<strong>Let's slow down together.</strong><br><br>" +

            "Breathe in slowly for 4 seconds.<br>" +

            "Hold for 4 seconds.<br>" +

            "Breathe out slowly for 4 seconds.<br><br>" +

            "Repeat this a few times and notice how you feel.";

    }

);


// ========================================
// DELAY CHALLENGE
// ========================================

delayButton.addEventListener(

    "click",

    function() {

        supportResult.classList.remove(
            "hidden"
        );


        supportResult.innerHTML =

            "<strong>5-minute delay started! ⏱</strong><br><br>" +

            "For the next five minutes, try doing something else. " +

            "Take a walk, drink water, listen to music, or message a friend.<br><br>" +

            "Every minute you delay is progress.";

    }

);


// ========================================
// MESSAGE PARTNER
// ========================================

messagePartnerButton.addEventListener(

    "click",

    function() {

        supportResult.classList.remove(
            "hidden"
        );


        supportResult.innerHTML =

            "<strong>Message sent to Miguel 💬</strong><br><br>" +

            '"Hey, I\'m having a craving right now. Could use some support."';


        setTimeout(

            function() {

                supportResult.innerHTML +=

                    "<br><br><strong>Miguel:</strong> " +

                    '"You\'ve got this! Try waiting a few minutes. I\'m here if you need me. 💪"';

            },

            1500

        );

    }

);


// ========================================
// CLOSE MODALS BY CLICKING BACKDROP
// ========================================

window.addEventListener(

    "click",

    function(event) {

        if (
            event.target ===
            logModal
        ) {

            logModal.classList.add(
                "hidden"
            );

        }


        if (
            event.target ===
            sosModal
        ) {

            sosModal.classList.add(
                "hidden"
            );

        }

    }

);

// ========================================
// REWARDS SYSTEM
// ========================================

const pointsBalance =
    document.getElementById(
        "pointsBalance"
    );


const levelProgress =
    document.getElementById(
        "levelProgress"
    );


const levelProgressText =
    document.getElementById(
        "levelProgressText"
    );


const pointsUntilNext =
    document.getElementById(
        "pointsUntilNext"
    );


const redeemButtons =
    document.querySelectorAll(
        ".redeem-button"
    );


// Track purchased rewards

let unlockedRewards = userData.unlockedRewards || [];

// ========================================
// UPDATE REWARDS PAGE
// ========================================

function updateRewards() {

    pointsBalance.textContent =

        userData.points.toLocaleString();


   // ========================================
// DYNAMIC LEVEL SYSTEM
// ========================================

const levels = [

    {
        level: 1,
        name: "Fresh Start",
        minXP: 0,
        nextXP: 250
    },

    {
        level: 2,
        name: "First Steps",
        minXP: 250,
        nextXP: 500
    },

    {
        level: 3,
        name: "Building Momentum",
        minXP: 500,
        nextXP: 1000
    },

    {
        level: 4,
        name: "Mindful Breather",
        minXP: 1000,
        nextXP: 1500
    },

    {
        level: 5,
        name: "Habit Breaker",
        minXP: 1500,
        nextXP: 2500
    },

    {
        level: 6,
        name: "Breathe Champion",
        minXP: 2500,
        nextXP: 5000
    }

];


let currentLevel =
    levels[0];


for (
    let i = 0;
    i < levels.length;
    i++
) {

    if (
        userData.totalXP >=
        levels[i].minXP
    ) {

        currentLevel =
            levels[i];

    }

}


const levelBadge =
    document.getElementById(
        "levelBadge"
    );


const levelNumber =
    document.getElementById(
        "levelNumber"
    );


const levelName =
    document.getElementById(
        "levelName"
    );


const levelLabel =
    document.getElementById(
        "levelLabel"
    );


levelBadge.textContent =
    "LVL " +
    currentLevel.level;

const profileLevel =
    document.getElementById(
        "profileLevel"
    );


if (profileLevel) {

    profileLevel.textContent =

        "LVL " +

        currentLevel.level;

}


levelNumber.textContent =
    "LEVEL " +
    currentLevel.level;


levelName.textContent =
    currentLevel.name;


levelLabel.textContent =
    currentLevel.name;


// Calculate progress within current level

let xpIntoLevel =

    userData.totalXP -

    currentLevel.minXP;


let xpNeededForLevel =

    currentLevel.nextXP -

    currentLevel.minXP;


let levelPercentage =

    (
        xpIntoLevel /

        xpNeededForLevel

    ) * 100;


levelPercentage =

    Math.min(
        levelPercentage,
        100
    );


levelProgress.style.width =

    levelPercentage +

    "%";


levelProgressText.textContent =

    userData.totalXP.toLocaleString() +

    " / " +

    currentLevel.nextXP.toLocaleString() +

    " XP";


let remaining =

    Math.max(

        currentLevel.nextXP -

        userData.totalXP,

        0

    );


pointsUntilNext.textContent =

    remaining.toLocaleString();

    // Update reward buttons

    redeemButtons.forEach(

        function(button) {


            const cost =

                Number(
                    button.dataset.cost
                );


            const reward =

                button.dataset.reward;


            // Already purchased

            if (
                unlockedRewards.includes(
                    reward
                )
            ) {

                button.textContent =
                    "✓ Unlocked";


                button.disabled =
                    true;

            }


            // Not enough points

            else if (
                userData.points <
                cost
            ) {

                button.textContent =

                    "🔒 " +

                    cost.toLocaleString();


                button.disabled =
                    true;

            }


            // Can purchase

            else {

                button.textContent =

                    "⭐ " +

                    cost.toLocaleString();


                button.disabled =
                    false;

            }

        }

    );

}


// ========================================
// REDEEM REWARDS
// ========================================

redeemButtons.forEach(

    function(button) {


        button.addEventListener(

            "click",

            function() {


                const cost =

                    Number(
                        button.dataset.cost
                    );


                const reward =

                    button.dataset.reward;


                if (
                    userData.points <
                    cost
                ) {

                    alert(

                        "You don't have enough points yet."

                    );

                    return;

                }


                // Deduct points

                userData.points -= cost;


                // Unlock reward

                unlockedRewards.push(
                    reward
                );

                userData.unlockedRewards =
                    unlockedRewards;

                saveData();


                // Refresh rewards page

                updateRewards();


                alert(

                    "Reward unlocked! 🎉\n\n" +

                    reward +

                    "\n\n" +

                    cost +

                    " BreathePoints redeemed."

                );

            }

        );

    }

);

// ========================================
// PROFILE & GOALS
// ========================================

const profileSessionLimit =
    document.getElementById(
        "profileSessionLimit"
    );


const profilePuffLimit =
    document.getElementById(
        "profilePuffLimit"
    );


const decreaseSessionLimit =
    document.getElementById(
        "decreaseSessionLimit"
    );


const increaseSessionLimit =
    document.getElementById(
        "increaseSessionLimit"
    );


const decreasePuffLimit =
    document.getElementById(
        "decreasePuffLimit"
    );


const increasePuffLimit =
    document.getElementById(
        "increasePuffLimit"
    );


const reductionGoalSlider =
    document.getElementById(
        "reductionGoalSlider"
    );


const reductionGoalValue =
    document.getElementById(
        "reductionGoalValue"
    );


const reductionGoalSection =
    document.getElementById(
        "reductionGoalSection"
    );


const profileGoalSummary =
    document.getElementById(
        "profileGoalSummary"
    );


const peerNotificationToggle =
    document.getElementById(
        "peerNotificationToggle"
    );


const cravingSupportToggle =
    document.getElementById(
        "cravingSupportToggle"
    );


const saveProfileButton =
    document.getElementById(
        "saveProfileButton"
    );


const connectDeviceButton =
    document.getElementById(
        "connectDeviceButton"
    );


const goalRadios =
    document.querySelectorAll(
        'input[name="goalType"]'
    );


// Temporary editable settings

let tempSessionLimit =
    userData.sessionLimit;


let tempPuffLimit =
    userData.puffLimit;


// ========================================
// SESSION LIMIT
// ========================================

increaseSessionLimit.addEventListener(

    "click",

    function() {

        tempSessionLimit++;

        profileSessionLimit.textContent =
            tempSessionLimit;

    }

);


decreaseSessionLimit.addEventListener(

    "click",

    function() {

        if (
            tempSessionLimit > 1
        ) {

            tempSessionLimit--;

            profileSessionLimit.textContent =
                tempSessionLimit;

        }

    }

);


// ========================================
// PUFF LIMIT
// ========================================

increasePuffLimit.addEventListener(

    "click",

    function() {

        tempPuffLimit += 5;

        profilePuffLimit.textContent =
            tempPuffLimit;

    }

);


decreasePuffLimit.addEventListener(

    "click",

    function() {

        if (
            tempPuffLimit > 5
        ) {

            tempPuffLimit -= 5;

            profilePuffLimit.textContent =
                tempPuffLimit;

        }

    }

);


// ========================================
// REDUCTION SLIDER
// ========================================

reductionGoalSlider.addEventListener(

    "input",

    function() {

        reductionGoalValue.textContent =

            reductionGoalSlider.value +

            "%";

    }

);


// ========================================
// GOAL TYPE
// ========================================

goalRadios.forEach(

    function(radio) {

        radio.addEventListener(

            "change",

            function() {

                if (
                    radio.value ===
                    "quit"
                ) {

                    reductionGoalSection.style.display =
                        "none";

                }

                else {

                    reductionGoalSection.style.display =
                        "block";

                }

            }

        );

    }

);


// ========================================
// SAVE PROFILE
// ========================================

saveProfileButton.addEventListener(

    "click",

    function() {


        const selectedGoal =

            document.querySelector(

                'input[name="goalType"]:checked'

            ).value;


        userData.goalType =
            selectedGoal;


        userData.sessionLimit =
            tempSessionLimit;


        userData.puffLimit =
            tempPuffLimit;


        userData.reductionGoal =

            Number(

                reductionGoalSlider.value

            );


        userData.peerNotifications =

            peerNotificationToggle.checked;


        userData.cravingSupport =

            cravingSupportToggle.checked;


        // Update Home limits

        document.getElementById(
            "sessionLimit"
        ).textContent =

            userData.sessionLimit;


        document.getElementById(
            "puffLimit"
        ).textContent =

            userData.puffLimit;


        // Update profile summary

        if (
            userData.goalType ===
            "quit"
        ) {

            profileGoalSummary.textContent =

                "Working toward becoming vape-free";

        }

        else {

            profileGoalSummary.textContent =

                "Reducing vaping by " +

                userData.reductionGoal +

                "%";

        }


        // Refresh Home dashboard

        updateDashboard();
        saveData();


        alert(

            "Your goals have been saved! ✓"

        );

    }

);


// ========================================
// DEVICE PLACEHOLDER
// ========================================

connectDeviceButton.addEventListener(

    "click",

    function() {

        alert(

            "Smart device integration is planned for a future version.\n\n" +

            "A compatible Bluetooth-enabled controller could eventually support automatic usage tracking and timed access controls."

        );

    }

);

// ========================================
// ONBOARDING
// ========================================

const onboarding =
    document.getElementById(
        "onboarding"
    );


const onboardingSteps =
    document.querySelectorAll(
        ".onboarding-step"
    );


const onboardingNextButtons =
    document.querySelectorAll(
        ".onboarding-next"
    );


function showOnboardingStep(
    stepId
) {

    onboardingSteps.forEach(

        function(step) {

            step.classList.remove(
                "active-onboarding-step"
            );

        }

    );


    document.getElementById(
        stepId
    ).classList.add(
        "active-onboarding-step"
    );


    onboarding.scrollTop = 0;

}


// Generic next buttons

onboardingNextButtons.forEach(

    function(button) {

        button.addEventListener(

            "click",

            function() {

                showOnboardingStep(

                    button.dataset.next

                );

            }

        );

    }

);


// ========================================
// PROFILE
// ========================================

const profileContinueButton =
    document.getElementById(
        "profileContinueButton"
    );


profileContinueButton.addEventListener(

    "click",

    function() {


        const name =
            document.getElementById(
                "onboardingName"
            ).value.trim();


        const birthdate =
            document.getElementById(
                "onboardingBirthdate"
            ).value;


        if (
            !name ||
            !birthdate
        ) {

            alert(

                "Please enter your name and date of birth."

            );

            return;

        }


        const today =
            new Date();


        const birth =
            new Date(
                birthdate
            );


        let age =

            today.getFullYear() -

            birth.getFullYear();


        const monthDifference =

            today.getMonth() -

            birth.getMonth();


        if (

            monthDifference < 0 ||

            (
                monthDifference === 0 &&

                today.getDate() <
                birth.getDate()
            )

        ) {

            age--;

        }


        if (
            age < 18
        ) {

            alert(

                "You must be at least 18 years old to continue with this prototype."

            );

            return;

        }


        userData.name =
            name;


        updateUserNameUI();


        userData.birthdate =
            birthdate;


        showOnboardingStep(

            "onboardingVerification"

        );

    }

);


// ========================================
// ID UPLOAD
// ========================================

const validIdUpload =
    document.getElementById(
        "validIdUpload"
    );


const uploadedFileName =
    document.getElementById(
        "uploadedFileName"
    );


validIdUpload.addEventListener(

    "change",

    function() {


        if (
            validIdUpload.files.length > 0
        ) {

            uploadedFileName.textContent =

                "✓ " +

                validIdUpload.files[0].name;

        }

    }

);


// ========================================
// AGE VERIFICATION
// ========================================

const verificationContinueButton =
    document.getElementById(
        "verificationContinueButton"
    );


verificationContinueButton.addEventListener(

    "click",

    function() {


        const ageConfirmation =

            document.getElementById(
                "ageConfirmation"
            );


        if (
            validIdUpload.files.length === 0
        ) {

            alert(

                "Please submit a valid ID to continue."

            );

            return;

        }


        if (
            !ageConfirmation.checked
        ) {

            alert(

                "Please confirm that you are at least 18 years old."

            );

            return;

        }


        // DEMO ONLY:
        // No ID is actually uploaded or stored.

        userData.ageVerified =
            true;


        showOnboardingStep(

            "onboardingPrivacy"

        );

    }

);


// ========================================
// PRIVACY
// ========================================

const privacyContinueButton =
    document.getElementById(
        "privacyContinueButton"
    );


privacyContinueButton.addEventListener(

    "click",

    function() {


        const privacyConsent =

            document.getElementById(
                "privacyConsent"
            );


        const termsConsent =

            document.getElementById(
                "termsConsent"
            );


        if (

            !privacyConsent.checked ||

            !termsConsent.checked

        ) {

            alert(

                "Please review and accept the Privacy Notice and Terms of Use to continue."

            );

            return;

        }


        userData.privacyConsent =
            true;


        showOnboardingStep(

            "onboardingGoal"

        );

    }

);


// Privacy notice demo

document.getElementById(
    "viewPrivacyButton"
).addEventListener(

    "click",

    function() {

        alert(

            "BreatheFree Privacy Notice — Prototype\n\n" +

            "This prototype demonstrates how user information may be handled in the proposed application.\n\n" +

            "A production version should clearly explain what data is collected, why it is collected, how long it is retained, who it may be shared with, and how users may exercise their data privacy rights.\n\n" +

            "Identity documents should only be processed for legitimate verification purposes using appropriate security safeguards."

        );

    }

);


// ========================================
// COMPLETE ONBOARDING
// ========================================

function completeOnboarding(
    selectedPlan
) {


    const selectedGoal =

        document.querySelector(

            'input[name="onboardingGoal"]:checked'

        ).value;


    const startingSessions =

        Number(

            document.getElementById(
                "onboardingSessionLimit"
            ).value

        );


    const startingPuffs =

        Number(

            document.getElementById(
                "onboardingPuffLimit"
            ).value

        );


    userData.goalType =
        selectedGoal;


    userData.sessionLimit =
        startingSessions;


    userData.puffLimit =
        startingPuffs;


    if (
        selectedPlan === "pro" &&
        userData.vapeCapConnected
    ) {

        userData.plan =
            "pro";

        updatePlanAccess();

    }
    

    else {

        userData.plan =
            "free";

    }


    userData.onboardingComplete =
        true;


    document.getElementById(
        "sessionLimit"
    ).textContent =

        userData.sessionLimit;


    document.getElementById(
        "puffLimit"
    ).textContent =

        userData.puffLimit;


    updateDashboard();

    saveData();

    onboarding.style.display =
        "none";


    alert(

        "Welcome to BreatheFree, " +

        userData.name +

        "! 🌿"

    );

}


// FREE

document.getElementById(
    "chooseFreeButton"
).addEventListener(

    "click",

    function() {

        completeOnboarding(
            "free"
        );

    }

);

// ========================================
// FREE / PRO SYSTEM
// ========================================

const proModal =
    document.getElementById(
        "proModal"
    );


const exploreProButton =
    document.getElementById(
        "exploreProButton"
    );


const upgradeProButton =
    document.getElementById(
        "upgradeProButton"
    );


const closeProModal =
    document.getElementById(
        "closeProModal"
    );


const continueFreeFromPro =
    document.getElementById(
        "continueFreeFromPro"
    );


const proPreviewButton =
    document.getElementById(
        "proPreviewButton"
    );


function openProModal() {

    proModal.classList.remove(
        "hidden"
    );

}


function closePro() {

    proModal.classList.add(
        "hidden"
    );

}


const progressUpgradeButton =
    document.getElementById(
        "progressUpgradeButton"
    );

if (progressUpgradeButton) {
    progressUpgradeButton.addEventListener(
        "click",
        openProModal
    );
}


exploreProButton.addEventListener(

    "click",

    openProModal

);


upgradeProButton.addEventListener(

    "click",

    openProModal

);


closeProModal.addEventListener(

    "click",

    closePro

);


// Continue Free during onboarding

continueFreeFromPro.addEventListener(

    "click",

    function() {

        closePro();


        if (
            !userData.onboardingComplete
        ) {

            completeOnboarding(
                "free"
            );

        }

    }

);


// PRO Preview

proPreviewButton.addEventListener(

    "click",

    function() {


        const activationCode =

            prompt(

                "Enter your Vape Cap activation code.\n\n" +

                "For this prototype, enter: DEMO-PRO"

            );


        if (
            activationCode !==
            "DEMO-PRO"
        ) {

            alert(

                "Invalid Vape Cap activation code."

            );

            return;

        }


        userData.vapeCapConnected =
            true;


        userData.plan =
            "pro";


        saveData();
        refreshAllUI();


        document.getElementById(
            "currentPlanText"
        ).textContent =

            "BreatheFree PRO";


        closePro();


        if (
            !userData.onboardingComplete
        ) {

            completeOnboarding(
                "pro"
            );

        }


        alert(

            "Vape Cap activated! 🧢✨\n\n" +

            "BreatheFree PRO has been unlocked.\n\n" +

            "You now have access to advanced reports, AI insights, real-world rewards, and 2× BreathePoints."

        );

    }

);

// ========================================
// PLAN ACCESS CONTROL
// ========================================

function updatePlanAccess() {
    const realWorldRewards =

    document.getElementById(
        "realWorldRewards"
    );


const realRewardLock =

    document.getElementById(
        "realRewardLock"
    );


if (
    userData.plan === "pro"
) {

    realWorldRewards.style.display =
        "block";


    realRewardLock.style.display =
        "none";

}

else {

    realWorldRewards.style.display =
        "none";


    realRewardLock.style.display =
        "flex";

}

    const proProgressLock =

        document.getElementById(
            "proProgressLock"
        );


    const advancedProgressContent =

        document.getElementById(
            "advancedProgressContent"
        );


    if (
        userData.plan === "pro"
    ) {

        proProgressLock.classList.add(
            "hidden"
        );


        advancedProgressContent.style.display =
            "block";

    }

    else {

        proProgressLock.classList.remove(
            "hidden"
        );


        advancedProgressContent.style.display =
            "none";

    }

    if (
        currentPage === "progressPage"
    ) {
        renderAICoach();
    }

}


// ========================================
// USER PROFILE UI
// ========================================

function updateUserNameUI() {
    const displayName = userData.name || "User";
    const firstInitial = displayName.charAt(0).toUpperCase();

    const homeUserName = document.getElementById("homeUserName");
    const profileUserName = document.getElementById("profileUserName");
    const motivationUserName = document.getElementById("motivationUserName");
    const headerAvatar = document.getElementById("headerAvatar");
    const profileAvatar = document.getElementById("profileAvatar");

    if (homeUserName) homeUserName.textContent = displayName;
    if (profileUserName) profileUserName.textContent = displayName;
    if (motivationUserName) motivationUserName.textContent = displayName;
    if (headerAvatar) headerAvatar.textContent = firstInitial;
    if (profileAvatar) profileAvatar.textContent = firstInitial;
}


// ========================================
// DEVELOPER DEMO MODE
// ========================================

const developerModal =
    document.getElementById("developerModal");

const closeDeveloperModal =
    document.getElementById("closeDeveloperModal");

const generateDemoDataButton =
    document.getElementById("generateDemoDataButton");

const restoreRealDataButton =
    document.getElementById("restoreRealDataButton");

const demoModeStatus =
    document.getElementById("demoModeStatus");

const demoModeDescription =
    document.getElementById("demoModeDescription");

const demoModeBadge =
    document.getElementById("demoModeBadge");

let developerTapCount = 0;
let developerTapTimer = null;


function deepCloneData(data) {

    return JSON.parse(
        JSON.stringify(data)
    );

}


function randomInteger(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


function weightedChoice(weightedItems) {

    const totalWeight = weightedItems.reduce(
        (total, item) => total + item.weight,
        0
    );

    let roll = Math.random() * totalWeight;

    for (const item of weightedItems) {

        roll -= item.weight;

        if (roll <= 0) {
            return item.value;
        }

    }

    return weightedItems[
        weightedItems.length - 1
    ].value;

}


function getDemoTrigger(dayOfWeek, hour) {

    const isWeekend =
        dayOfWeek === 0 ||
        dayOfWeek === 6;

    if (isWeekend) {

        return weightedChoice([
            { value: "Boredom", weight: 30 },
            { value: "Friends", weight: 28 },
            { value: "Habit", weight: 18 },
            { value: "Craving", weight: 12 },
            { value: "After Meal", weight: 8 },
            { value: "Stress", weight: 4 }
        ]);

    }

    if (hour >= 16 && hour <= 22) {

        return weightedChoice([
            { value: "Academic Pressure", weight: 34 },
            { value: "Stress", weight: 30 },
            { value: "Habit", weight: 14 },
            { value: "Craving", weight: 12 },
            { value: "Friends", weight: 6 },
            { value: "After Meal", weight: 4 }
        ]);

    }

    return weightedChoice([
        { value: "Stress", weight: 27 },
        { value: "Academic Pressure", weight: 24 },
        { value: "Habit", weight: 20 },
        { value: "Craving", weight: 14 },
        { value: "After Meal", weight: 10 },
        { value: "Boredom", weight: 5 }
    ]);

}


function getDemoSessionHour(dayOfWeek) {

    const isWeekend =
        dayOfWeek === 0 ||
        dayOfWeek === 6;

    if (isWeekend) {

        return weightedChoice([
            { value: randomInteger(10, 13), weight: 20 },
            { value: randomInteger(14, 17), weight: 30 },
            { value: randomInteger(18, 23), weight: 50 }
        ]);

    }

    return weightedChoice([
        { value: randomInteger(7, 10), weight: 12 },
        { value: randomInteger(11, 15), weight: 23 },
        { value: randomInteger(16, 19), weight: 43 },
        { value: randomInteger(20, 23), weight: 22 }
    ]);

}


function generateDemoHistory() {

    const generatedHistory = [];

    const today = new Date();
    today.setHours(12, 0, 0, 0);

    for (
        let daysAgo = 29;
        daysAgo >= 0;
        daysAgo--
    ) {

        const date = new Date(today);

        date.setDate(
            date.getDate() - daysAgo
        );

        const dayOfWeek =
            date.getDay();

        const isWeekend =
            dayOfWeek === 0 ||
            dayOfWeek === 6;

        // progressRatio grows from 0 at the beginning
        // of the demo month to 1 near the present.
        const progressRatio =
            (29 - daysAgo) / 29;

        let expectedSessions =
            9.2 - (progressRatio * 4.1);

        if (isWeekend) {
            expectedSessions += 1.4;
        }

        // Simulate difficult school days.
        if (
            dayOfWeek === 1 ||
            dayOfWeek === 4
        ) {
            expectedSessions += 0.8;
        }

        // Add occasional realistic setbacks.
        if (Math.random() < 0.13) {
            expectedSessions += randomInteger(2, 4);
        }

        const dailySessions =
            Math.max(
                2,
                Math.round(
                    expectedSessions +
                    (Math.random() * 3 - 1.5)
                )
            );

        for (
            let sessionIndex = 0;
            sessionIndex < dailySessions;
            sessionIndex++
        ) {

            const hour =
                getDemoSessionHour(dayOfWeek);

            const timestamp =
                new Date(date);

            timestamp.setHours(
                hour,
                randomInteger(0, 59),
                randomInteger(0, 59),
                0
            );

            const trigger =
                getDemoTrigger(
                    dayOfWeek,
                    hour
                );

            let cravingBase =
                7.4 - (progressRatio * 2.2);

            if (
                trigger === "Stress" ||
                trigger === "Academic Pressure"
            ) {
                cravingBase += 1;
            }

            if (hour >= 20) {
                cravingBase += 0.5;
            }

            const craving =
                Math.max(
                    1,
                    Math.min(
                        10,
                        Math.round(
                            cravingBase +
                            (Math.random() * 3 - 1.5)
                        )
                    )
                );

            const puffBase =
                8.5 - (progressRatio * 2.4);

            const puffs =
                Math.max(
                    2,
                    Math.round(
                        puffBase +
                        craving * 0.35 +
                        (Math.random() * 4 - 2)
                    )
                );

            generatedHistory.push({
                id:
                    timestamp.getTime() +
                    sessionIndex,

                timestamp:
                    timestamp.toISOString(),

                puffs:
                    puffs,

                craving:
                    craving,

                trigger:
                    trigger,

                demoGenerated:
                    true
            });

        }

    }

    return generatedHistory.sort(
        (a, b) =>
            new Date(a.timestamp) -
            new Date(b.timestamp)
    );

}




function updateDeveloperAnalyticsPreview() {

    const averageElement =
        document.getElementById(
            "demoAnalyticsAverage"
        );

    const reductionElement =
        document.getElementById(
            "demoAnalyticsReduction"
        );

    const triggerElement =
        document.getElementById(
            "demoAnalyticsTrigger"
        );

    const adherenceElement =
        document.getElementById(
            "demoAnalyticsAdherence"
        );

    if (
        !averageElement ||
        !reductionElement ||
        !triggerElement ||
        !adherenceElement
    ) {
        return;
    }

    if (
        typeof analyzeUsage !== "function"
    ) {
        return;
    }

    const analytics =
        analyzeUsage(30);

    averageElement.textContent =
        analytics.averageSessionsPerDay +
        " / day";

    reductionElement.textContent =
        analytics.reductionPercent +
        "%";

    triggerElement.textContent =
        analytics.topTrigger.trigger;

    adherenceElement.textContent =
        analytics.goalAdherence +
        "%";

}

function updateDemoModeUI() {

    if (
        !demoModeStatus ||
        !demoModeDescription ||
        !demoModeBadge
    ) {
        return;
    }

    if (userData.demoMode) {

        demoModeStatus.textContent =
            "Demo Mode Active";

        demoModeDescription.textContent =
            "A generated 30-day presentation dataset is currently loaded.";

        demoModeBadge.textContent =
            "ACTIVE";

        demoModeBadge.classList.add(
            "active-demo-badge"
        );

        if (generateDemoDataButton) {
            generateDemoDataButton.textContent =
                "Regenerate 30-Day Demo Data";
        }

        if (restoreRealDataButton) {
            restoreRealDataButton.disabled =
                false;
        }

    }

    else {

        demoModeStatus.textContent =
            "Demo Mode Off";

        demoModeDescription.textContent =
            "Your current app data is unchanged.";

        demoModeBadge.textContent =
            "OFF";

        demoModeBadge.classList.remove(
            "active-demo-badge"
        );

        if (generateDemoDataButton) {
            generateDemoDataButton.textContent =
                "Generate 30-Day Demo Data";
        }

        if (restoreRealDataButton) {
            restoreRealDataButton.disabled =
                !userData.demoBackup;
        }

    }

    updateDeveloperAnalyticsPreview();

}


function refreshAllUI() {

    updateUserNameUI();

    document.getElementById(
        "sessionLimit"
    ).textContent =
        userData.sessionLimit;

    document.getElementById(
        "puffLimit"
    ).textContent =
        userData.puffLimit;

    const currentPlanText =
        document.getElementById(
            "currentPlanText"
        );

    if (currentPlanText) {

        currentPlanText.textContent =
            userData.plan === "pro"
            ? "BreatheFree PRO"
            : "BreatheFree FREE";

    }

    updateDashboard();
    updateRewards();
    updatePlanAccess();
    renderAICoach();
    updateDemoModeUI();

    if (
        userData.plan === "pro"
    ) {
        updateDynamicReport();
    }

    updateAICoach();
    bindCoachButtons();

    if (typeof renderRecoveryScore === "function") {
        renderRecoveryScore();
    }
    if (typeof renderSmartGoal === "function") renderSmartGoal();
    if (typeof updateAchievements === "function") updateAchievements();

    if (typeof updateRiskMonitorCard === "function") updateRiskMonitorCard();
    if (typeof bindRiskMonitorButtons === "function") bindRiskMonitorButtons();
}


function openDeveloperMode() {

    if (!developerModal) {
        return;
    }

    // Show the modal first so optional analytics rendering
    // can never prevent the hidden developer panel from opening.
    developerModal.classList.remove(
        "hidden"
    );

    try {
        updateDemoModeUI();
    }

    catch (error) {
        console.warn(
            "Developer analytics preview could not be refreshed:",
            error
        );
    }

}


function closeDeveloperMode() {

    developerModal.classList.add(
        "hidden"
    );

}


function activateDemoMode() {

    // Only create the backup once. Regenerating demo
    // data never overwrites the user's original state.
    if (
        !userData.demoMode &&
        !userData.demoBackup
    ) {

        const backup =
            deepCloneData(userData);

        backup.demoBackup =
            null;

        backup.demoMode =
            false;

        backup.demoGeneratedAt =
            null;

        userData.demoBackup =
            backup;

    }

    userData.demoMode =
        true;

    userData.demoGeneratedAt =
        new Date().toISOString();

    userData.sessionHistory =
        generateDemoHistory();

    // Make the presentation dataset immediately useful.
    userData.plan =
        "pro";

    userData.vapeCapConnected =
        true;

    userData.points =
        Math.max(
            userData.points,
            3850
        );

    userData.totalXP =
        Math.max(
            userData.totalXP,
            1850
        );

    userData.streak =
        7;

    saveData();
    refreshAllUI();

    alert(
        "Developer Demo Mode activated! 🛠️\n\n" +
        "30 days of realistic college-student vaping history have been generated.\n\n" +
        "Your original data is safely backed up and can be restored from this panel."
    );

}


function restoreRealUserData() {

    if (
        !userData.demoBackup
    ) {

        alert(
            "No original data backup is available."
        );

        return;

    }

    const restoredData =
        deepCloneData(
            userData.demoBackup
        );

    userData = {
        ...userData,
        ...restoredData,
        demoMode: false,
        demoBackup: null,
        demoGeneratedAt: null
    };

    unlockedRewards =
        userData.unlockedRewards || [];

    saveData();
    refreshAllUI();

    alert(
        "Demo Mode disabled. ✓\n\n" +
        "Your original app data has been restored."
    );

}


function registerDeveloperTap() {

    developerTapCount++;

    clearTimeout(
        developerTapTimer
    );

    developerTapTimer =
        setTimeout(
            function() {
                developerTapCount = 0;
            },
            3000
        );

    if (
        developerTapCount >= 5
    ) {

        developerTapCount = 0;

        clearTimeout(
            developerTapTimer
        );

        openDeveloperMode();

    }

}


const developerTrigger =
    document.getElementById(
        "headerAvatar"
    );

function bindDeveloperTrigger() {

    if (!developerTrigger) {
        return;
    }

    developerTrigger.addEventListener(
        "click",
        registerDeveloperTap
    );

    developerTrigger.addEventListener(
        "keydown",
        function(event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                registerDeveloperTap();
            }

        }
    );

}

bindDeveloperTrigger();


if (closeDeveloperModal) {

    closeDeveloperModal.addEventListener(
        "click",
        closeDeveloperMode
    );

}


if (generateDemoDataButton) {

    generateDemoDataButton.addEventListener(
        "click",
        activateDemoMode
    );

}


if (restoreRealDataButton) {

    restoreRealDataButton.addEventListener(
        "click",
        restoreRealUserData
    );

}


window.addEventListener(
    "click",
    function(event) {

        if (
            event.target ===
            developerModal
        ) {
            closeDeveloperMode();
        }

    }
);




// ========================================
// RECOVERY SCORE
// ========================================

function clampScore(value) {
    return Math.max(0, Math.min(100, Math.round(value)));
}

function calculateRecoveryScore() {
    const a7 = analyzeUsage(7);
    const a30 = analyzeUsage(30);

    if (!a30.totalSessions) {
        return {
            score: 0,
            rating: "Building your baseline",
            message: "Keep logging sessions to measure your progress.",
            factors: {
                goal: 0,
                reduction: 0,
                craving: 0,
                consistency: 0,
                engagement: 0
            }
        };
    }

    const goal = clampScore(a30.goalAdherence);

    // 0% reduction starts at 50; 30%+ reduction approaches 100.
    // Increased usage lowers the factor below 50.
    const reduction = clampScore(50 + (a30.reductionPercent * 1.7));

    // Lower average craving and fewer high-craving sessions improve control.
    const cravingAverageScore = 100 - ((a30.averageCraving - 1) / 9 * 100);
    const craving = clampScore(
        cravingAverageScore * 0.65 +
        (100 - a30.highCravingPercentage) * 0.35
    );

    // Consistency rewards days under goal and an active streak without
    // making streak length the sole measure of success.
    const streakContribution = Math.min(100, (a30.currentStreak / 7) * 100);
    const consistency = clampScore(
        a30.goalAdherence * 0.7 +
        streakContribution * 0.3
    );

    // Engagement uses logging density plus existing app XP.
    const loggingDays = a30.dailyCounts.filter(count => count > 0).length;
    const loggingCoverage = (loggingDays / 30) * 100;
    const xpContribution = Math.min(100, (Number(userData.totalXP) || 0) / 20);
    const engagement = clampScore(
        loggingCoverage * 0.75 +
        xpContribution * 0.25
    );

    const score = clampScore(
        goal * 0.30 +
        reduction * 0.25 +
        craving * 0.20 +
        consistency * 0.15 +
        engagement * 0.10
    );

    let rating = "Needs Attention";
    let message = "Small changes can make a meaningful difference. Focus on one manageable goal today.";

    if (score >= 85) {
        rating = "Excellent Progress";
        message = "Your recent habits show strong, consistent improvement. Keep protecting what is working.";
    } else if (score >= 70) {
        rating = "Great Progress";
        message = "You are moving in the right direction. A little more consistency can push your score even higher.";
    } else if (score >= 55) {
        rating = "Steady Progress";
        message = "Your recovery trend is developing. Focus on your highest-risk trigger and daily goal.";
    } else if (score >= 40) {
        rating = "Building Momentum";
        message = "You have a foundation to build on. Try reducing one high-risk session window this week.";
    }

    return {
        score,
        rating,
        message,
        factors: {
            goal,
            reduction,
            craving,
            consistency,
            engagement
        }
    };
}

function setRecoveryBar(id, value) {
    const element = document.getElementById(id);
    if (element) element.style.width = value + "%";
}

function renderRecoveryScore() {
    const result = calculateRecoveryScore();

    ["homeRecoveryScore", "progressRecoveryScore"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = result.score;
    });

    ["homeRecoveryRating", "progressRecoveryRating"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = result.rating;
    });

    ["homeRecoveryMessage", "progressRecoveryMessage"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = result.message;
    });

    setRecoveryBar("homeRecoveryBar", result.score);

    const factorMap = {
        Goal: result.factors.goal,
        Reduction: result.factors.reduction,
        Craving: result.factors.craving,
        Consistency: result.factors.consistency,
        Engagement: result.factors.engagement
    };

    Object.entries(factorMap).forEach(([name, value]) => {
        const scoreEl = document.getElementById("recovery" + name + "Score");
        if (scoreEl) scoreEl.textContent = value + "%";
        setRecoveryBar("recovery" + name + "Bar", value);
    });

    ["homeRecoveryRing", "progressRecoveryRing"].forEach(id => {
        const ring = document.getElementById(id);
        if (ring) {
            ring.style.setProperty("--recovery-score", result.score * 3.6 + "deg");
        }
    });
}

window.BreatheFreeRecovery = {
    calculateRecoveryScore,
    renderRecoveryScore
};


// ========================================
// AI COACH
// ========================================

let currentCoachRecommendation = {
    primaryAction: "progress",
    secondaryAction: null
};

function formatHour(hour) {
    if (hour === 0) return "12 AM";
    if (hour === 12) return "12 PM";
    return hour > 12 ? (hour - 12) + " PM" : hour + " AM";
}

function generateAICoachInsight() {
    const a7 = analyzeUsage(7);
    const a14 = analyzeUsage(14);
    const a30 = analyzeUsage(30);

    if (!a30.totalSessions) {
        return {
            title: "Start logging to meet your AI Coach.",
            text: "Log your sessions, cravings, and triggers. I’ll look for patterns and suggest practical next steps.",
            primaryLabel: "Log a Session",
            primaryAction: "log",
            secondaryLabel: null,
            secondaryAction: null,
            tone: "neutral"
        };
    }

    // High-risk patterns take priority.
    if (a7.highCravingPercentage >= 35 && a7.eveningPercentage >= 35) {
        return {
            title: "High cravings are clustering in the evening.",
            text: `${a7.highCravingPercentage}% of recent sessions had cravings of 8–10, and ${a7.eveningPercentage}% happened at night. Try a 2-minute breathing exercise before your usual evening vape window.`,
            primaryLabel: "Open SOS",
            primaryAction: "sos",
            secondaryLabel: "View Progress",
            secondaryAction: "progress",
            tone: "risk"
        };
    }

    if (a14.topTrigger && ["Stress", "Academic Pressure"].includes(a14.topTrigger.trigger) && a14.topTrigger.percentage >= 20) {
        return {
            title: `${a14.topTrigger.trigger} is your top trigger.`,
            text: `It appears in ${a14.topTrigger.percentage}% of your sessions over the last 14 days. Your peak usage is around ${formatHour(a14.peakHour)}. Consider opening Breathe or SOS before that time.`,
            primaryLabel: "Open SOS",
            primaryAction: "sos",
            secondaryLabel: "See My Patterns",
            secondaryAction: "progress",
            tone: "warning"
        };
    }

    if (a30.reductionPercent >= 10) {
        return {
            title: `Your sessions are down ${a30.reductionPercent}%. Great progress.`,
            text: `You’re averaging ${a30.averageSessionsPerDay} sessions per day with ${a30.goalAdherence}% goal adherence. Keep protecting the routines that are working.`,
            primaryLabel: "View Progress",
            primaryAction: "progress",
            secondaryLabel: null,
            secondaryAction: null,
            tone: "positive"
        };
    }

    if (a14.eveningPercentage >= 40) {
        return {
            title: "Evenings are your highest-risk window.",
            text: `${a14.eveningPercentage}% of your recent sessions happen between 6 PM and midnight. Try delaying your first evening session by 10 minutes.`,
            primaryLabel: "Open SOS",
            primaryAction: "sos",
            secondaryLabel: "View Progress",
            secondaryAction: "progress",
            tone: "warning"
        };
    }

    return {
        title: `${a30.topTrigger.trigger} is your most common recent trigger.`,
        text: `You average ${a30.averageSessionsPerDay} sessions per day and ${a30.averagePuffsPerSession} puffs per session. Keep logging so your Coach can spot stronger trends.`,
        primaryLabel: "View Progress",
        primaryAction: "progress",
        secondaryLabel: "Open SOS",
        secondaryAction: "sos",
        tone: "neutral"
    };
}

function performCoachAction(action) {
    if (action === "sos") {
        if (typeof openSOS === "function") {
            openSOS();
        } else {
            const sosModal = document.getElementById("sosModal");
            if (sosModal) sosModal.classList.remove("hidden");
        }
        return;
    }

    if (action === "log") {
        const logButton = document.getElementById("logSessionButton");
        if (logButton) logButton.click();
        return;
    }

    if (action === "home") {
        navigateToPage("home");
        return;
    }

    navigateToPage("progress");
}

function renderCoachCard(prefix, insight) {
    const title = document.getElementById(prefix + "AICoachTitle");
    const text = document.getElementById(prefix + "AICoachText");
    const card = document.getElementById(prefix + "AICoachCard");
    const primary = document.getElementById(prefix + "CoachPrimary");
    const secondary = document.getElementById(prefix + "CoachSecondary");

    if (!title || !text || !card || !primary) return;

    title.textContent = insight.title;
    text.textContent = insight.text;
    card.dataset.tone = insight.tone;

    primary.textContent = insight.primaryLabel;
    primary.dataset.action = insight.primaryAction;

    if (secondary) {
        if (insight.secondaryLabel && insight.secondaryAction) {
            secondary.textContent = insight.secondaryLabel;
            secondary.dataset.action = insight.secondaryAction;
            secondary.classList.remove("hidden");
        } else {
            secondary.classList.add("hidden");
            secondary.dataset.action = "";
        }
    }
}

function updateAICoach() {
    const insight = generateAICoachInsight();
    currentCoachRecommendation = insight;

    renderCoachCard("home", insight);
    renderCoachCard("progress", {
        ...insight,
        primaryLabel: insight.primaryAction === "progress" ? "View Today" : insight.primaryLabel,
        primaryAction: insight.primaryAction === "progress" ? "home" : insight.primaryAction
    });
}

function bindCoachButtons() {
    [
        "homeCoachPrimary",
        "homeCoachSecondary",
        "progressCoachPrimary",
        "progressCoachSecondary"
    ].forEach(id => {
        const button = document.getElementById(id);
        if (!button || button.dataset.coachBound === "true") return;

        button.dataset.coachBound = "true";
        button.addEventListener("click", function() {
            performCoachAction(this.dataset.action);
        });
    });
}




// ========================================
// PHASE 4.4 VISUAL RISK MONITOR
// ========================================

function updateRiskMonitorCard() {
    const homeTitle = document.getElementById("riskMonitorTitle");
    const homeText = document.getElementById("riskMonitorText");
    const progTitle = document.getElementById("riskMonitorProgressTitle");
    const progText = document.getElementById("riskMonitorProgressText");

    const latest = userData.sessionHistory && userData.sessionHistory.length
        ? userData.sessionHistory[userData.sessionHistory.length - 1]
        : null;

    const a7 = analyzeUsage(7);

    let title = "No immediate risk detected.";
    let text = "Your coach will flag high-craving moments after you log a session.";

    if (latest) {
        const risk = evaluateSessionRisk(latest);
        if (risk.highRisk) {
            title = "High Craving Detected ⚠️";
            text = `Craving ${risk.craving}/10 with ${risk.trigger || "a high-risk trigger"} near ${formatHour(risk.hour)}. Open SOS before the next session.`;
        } else if (a7.highCravingPercentage >= 25) {
            title = "Risk is trending upward.";
            text = `${a7.highCravingPercentage}% of recent sessions had cravings of 8–10. Try a breathing break before your usual vape window.`;
        }
    }

    if (homeTitle) homeTitle.textContent = title;
    if (homeText) homeText.textContent = text;
    if (progTitle) progTitle.textContent = title;
    if (progText) progText.textContent = text;
}

function bindRiskMonitorButtons() {
    const open = document.getElementById("riskMonitorOpen");
    const progress = document.getElementById("riskMonitorProgress");
    const progressOpen = document.getElementById("riskMonitorProgressOpen");
    const progressView = document.getElementById("riskMonitorProgressView");

    if (open && !open.dataset.bound) {
        open.dataset.bound = "1";
        open.addEventListener("click", () => showRiskPrediction(userData.sessionHistory[userData.sessionHistory.length - 1] || {}));
    }
    if (progress && !progress.dataset.bound) {
        progress.dataset.bound = "1";
        progress.addEventListener("click", () => navigateToPage("progressPage"));
    }
    if (progressOpen && !progressOpen.dataset.bound) {
        progressOpen.dataset.bound = "1";
        progressOpen.addEventListener("click", () => showRiskPrediction(userData.sessionHistory[userData.sessionHistory.length - 1] || {}));
    }
    if (progressView && !progressView.dataset.bound) {
        progressView.dataset.bound = "1";
        progressView.addEventListener("click", () => navigateToPage("homePage"));
    }
}

// ========================================
// PHASE 4.6 VISUAL ACHIEVEMENT RENDERER
// ========================================

function ensureAchievementState() {
    if (!Array.isArray(userData.achievements)) userData.achievements = [];
}

function updateAchievements() {
    ensureAchievementState();
    const a30 = analyzeUsage(30);
    let changed = false;

    achievementDefinitions.forEach(def => {
        if (def.test(a30) && !userData.achievements.includes(def.id)) {
            userData.achievements.push(def.id);
            userData.totalXP = (Number(userData.totalXP) || 0) + def.xp;
            changed = true;
        }
    });

    if (changed) saveData();
    renderAchievements();
}

function renderAchievements() {
    ensureAchievementState();
    const grid = document.getElementById("achievementGrid");
    if (!grid) return;

    grid.innerHTML = achievementDefinitions.map(def => {
        const unlocked = userData.achievements.includes(def.id);
        return `
            <div class="achievement-card ${unlocked ? "unlocked" : "locked"}">
                <div class="achievement-icon">${unlocked ? def.icon : "🔒"}</div>
                <strong>${def.title}</strong>
                <span>${unlocked ? "Unlocked" : "Locked"} · +${def.xp} XP</span>
            </div>
        `;
    }).join("");
}

window.BreatheFreeRiskMonitor = { updateRiskMonitorCard, bindRiskMonitorButtons };
window.BreatheFreeAchievements = { updateAchievements, renderAchievements };

// ========================================
// PHASE 4.4 — AI RISK PREDICTION
// ========================================

function evaluateSessionRisk(session) {
    const craving = Number(session.craving) || 0;
    const trigger = session.trigger || "";
    const hour = new Date(session.timestamp || Date.now()).getHours();
    let risk = 0;

    if (craving >= 8) risk += 2;
    if (craving >= 10) risk += 1;
    if (["Stress", "Academic Pressure"].includes(trigger)) risk += 2;
    if (hour >= 20 || hour <= 5) risk += 1;

    return {
        highRisk: risk >= 4,
        risk,
        craving,
        trigger,
        hour
    };
}

function showRiskPrediction(session) {
    const result = evaluateSessionRisk(session);
    if (!result.highRisk) return;

    const modal = document.getElementById("riskPredictionModal");
    const title = document.getElementById("riskPredictionTitle");
    const text = document.getElementById("riskPredictionText");
    if (!modal) return;

    title.textContent = "Pause before your next puff.";
    text.textContent =
        `You logged a craving of ${result.craving}/10 with ${result.trigger || "a high-risk trigger"}. ` +
        "Taking a short pause now may help you regain control.";
    modal.classList.remove("hidden");
}

function closeRiskPrediction() {
    const modal = document.getElementById("riskPredictionModal");
    if (modal) modal.classList.add("hidden");
}

function bindRiskPredictionUI() {
    const close = document.getElementById("closeRiskModal");
    const breathe = document.getElementById("riskBreatheButton");
    const delay = document.getElementById("riskDelayButton");
    const partner = document.getElementById("riskPartnerButton");

    if (close && !close.dataset.bound) {
        close.dataset.bound = "1";
        close.addEventListener("click", closeRiskPrediction);
    }
    if (breathe && !breathe.dataset.bound) {
        breathe.dataset.bound = "1";
        breathe.addEventListener("click", () => {
            closeRiskPrediction();
            if (typeof openSOS === "function") openSOS();
            else {
                const modal = document.getElementById("sosModal");
                if (modal) modal.classList.remove("hidden");
            }
        });
    }
    if (delay && !delay.dataset.bound) {
        delay.dataset.bound = "1";
        delay.addEventListener("click", () => {
            closeRiskPrediction();
            alert("10-minute delay started. You’ve got this. ⏱️");
        });
    }
    if (partner && !partner.dataset.bound) {
        partner.dataset.bound = "1";
        partner.addEventListener("click", () => {
            const status = document.getElementById("riskPartnerStatus");
            if (status) {
                status.textContent = "Demo notification sent to your accountability partner. ✓";
                status.classList.remove("hidden");
            }
        });
    }
}

// ========================================
// PHASE 4.5 — SMART GOAL ADJUSTMENT
// ========================================

let pendingSmartGoal = null;

function calculateSmartGoalRecommendation() {
    const a14 = analyzeUsage(14);
    if (a14.totalSessions < 10) return null;

    const current = Number(userData.sessionLimit) || 10;
    const avg = a14.averageSessionsPerDay;
    const recommended = Math.max(1, Math.floor(avg - 0.5));

    if (recommended >= current) return null;
    if (current - recommended < 1) return null;

    return { current, average: avg, recommended };
}

function renderSmartGoal() {
    const title = document.getElementById("smartGoalTitle");
    const text = document.getElementById("smartGoalText");
    const actions = document.getElementById("smartGoalActions");
    if (!title || !text || !actions) return;

    pendingSmartGoal = calculateSmartGoalRecommendation();

    if (!pendingSmartGoal) {
        title.textContent = "Your current goal looks appropriate.";
        text.textContent = "Keep logging consistently. Your Coach will suggest a new target when your recent average supports it.";
        actions.classList.add("hidden");
        return;
    }

    title.textContent = `Reduce your daily goal to ${pendingSmartGoal.recommended} sessions?`;
    text.textContent =
        `Your current limit is ${pendingSmartGoal.current}/day, while your 14-day average is ${pendingSmartGoal.average}/day. ` +
        "This smaller step may be challenging but achievable.";
    actions.classList.remove("hidden");
}

function bindSmartGoalUI() {
    const accept = document.getElementById("acceptSmartGoal");
    const dismiss = document.getElementById("dismissSmartGoal");

    if (accept && !accept.dataset.bound) {
        accept.dataset.bound = "1";
        accept.addEventListener("click", () => {
            if (!pendingSmartGoal) return;
            userData.sessionLimit = pendingSmartGoal.recommended;
            saveData();
            refreshAllUI();
            alert(`New daily goal set to ${userData.sessionLimit} sessions. 🎯`);
        });
    }

    if (dismiss && !dismiss.dataset.bound) {
        dismiss.dataset.bound = "1";
        dismiss.addEventListener("click", () => {
            const actions = document.getElementById("smartGoalActions");
            if (actions) actions.classList.add("hidden");
        });
    }
}

// ========================================
// PHASE 4.6 — ACHIEVEMENT SYSTEM
// ========================================

const achievementDefinitions = [
    { id: "first_day", icon: "🥉", title: "First Day", xp: 50,
      test: a => a.totalSessions >= 1 },
    { id: "seven_day", icon: "🥈", title: "7-Day Streak", xp: 150,
      test: a => a.currentStreak >= 7 },
    { id: "thirty_day", icon: "🥇", title: "30-Day Streak", xp: 500,
      test: a => a.currentStreak >= 30 },
    { id: "hundred_sessions", icon: "🔥", title: "100 Sessions Logged", xp: 250,
      test: a => userData.sessionHistory.length >= 100 },
    { id: "under_goal", icon: "💚", title: "First Week Under Goal", xp: 200,
      test: a => analyzeUsage(7).goalAdherence >= 100 },
    { id: "accountability", icon: "🤝", title: "Accountability Hero", xp: 100,
      test: a => Boolean(userData.accountabilityPartner) || userData.demoMode }
];

function updateAchievements() {
    const a30 = analyzeUsage(30);
    if (!Array.isArray(userData.achievements)) userData.achievements = [];

    let changed = false;

    achievementDefinitions.forEach(def => {
        if (def.test(a30) && !userData.achievements.includes(def.id)) {
            userData.achievements.push(def.id);
            userData.totalXP = (Number(userData.totalXP) || 0) + def.xp;
            changed = true;
        }
    });

    if (changed) saveData();
    renderAchievements();
}

function renderAchievements() {
    const grid = document.getElementById("achievementGrid");
    if (!grid) return;
    if (!Array.isArray(userData.achievements)) userData.achievements = [];

    grid.innerHTML = achievementDefinitions.map(def => {
        const unlocked = userData.achievements.includes(def.id);
        return `
            <div class="achievement-card ${unlocked ? "unlocked" : "locked"}">
                <div class="achievement-icon">${unlocked ? def.icon : "🔒"}</div>
                <strong>${def.title}</strong>
                <span>${unlocked ? "Unlocked" : "Locked"} · +${def.xp} XP</span>
            </div>
        `;
    }).join("");
}

window.BreatheFreeRisk = { evaluateSessionRisk, showRiskPrediction };
window.BreatheFreeSmartGoals = { calculateSmartGoalRecommendation, renderSmartGoal };
window.BreatheFreeAchievements = { updateAchievements, renderAchievements };

// ========================================
// INITIALIZE
// ========================================

updateUserNameUI();
updateDashboard();
renderAICoach();

updateRewards();

document.getElementById(
    "sessionLimit"
).textContent =

    userData.sessionLimit;


document.getElementById(
    "puffLimit"
).textContent =

    userData.puffLimit;


if (
    userData.plan === "pro"
) {

    document.getElementById(
        "currentPlanText"
    ).textContent =

        "BreatheFree PRO";

}

else {

    document.getElementById(
        "currentPlanText"
    ).textContent =

        "BreatheFree FREE";

}


calculateTodayUsage();

updateDashboard();

updateRewards();

updatePlanAccess();

// ========================================
// RESTORE SAVED USER
// ========================================

if (
    userData.onboardingComplete
) {

    onboarding.style.display =
        "none";

}

else {

    onboarding.style.display =
        "block";

}

// Final Phase 4.2 UI initialization
bindCoachButtons();
updateAICoach();

renderRecoveryScore();


// Phase 4.4–4.6 initialization
bindRiskPredictionUI();
bindSmartGoalUI();
renderSmartGoal();
updateAchievements();

updateRiskMonitorCard();
bindRiskMonitorButtons();
updateAchievements();
renderAchievements();
