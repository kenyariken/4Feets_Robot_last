// Aボタンで歩行開始・停止を切り替え
input.onButtonPressed(Button.A, function () {
    if (isWalking) {
        isWalking = false
        calibrateServos()
    } else {
        isWalking = true
    }
})
function trotStepB () {
    // StepB：右前＋左前が後、右後＋左後が前
    // 右前（弱め）
    pins.servoWritePin(AnalogPin.P11, 165)
    // 左前（強め）
    pins.servoWritePin(AnalogPin.P12, 165)
    // 右後（弱め）
    pins.servoWritePin(AnalogPin.P13, 15)
    // 左後（強め）
    pins.servoWritePin(AnalogPin.P14, 15)
}
function trotStepA () {
    // StepA：右前＋左前が前、右後＋左後が後
    // 右前（弱め）
    pins.servoWritePin(AnalogPin.P11, 15)
    // 左前（強め）
    pins.servoWritePin(AnalogPin.P12, 15)
    // 右後（弱め）
    pins.servoWritePin(AnalogPin.P13, 165)
    // 左後（強め）
    pins.servoWritePin(AnalogPin.P14, 165)
}
// キャリブレーション（すべてのサーボを90°にセット）
function calibrateServos () {
    pins.servoWritePin(AnalogPin.P11, 90)
    pins.servoWritePin(AnalogPin.P14, 90)
    pins.servoWritePin(AnalogPin.P12, 90)
    pins.servoWritePin(AnalogPin.P13, 90)
}
let isWalking = false
calibrateServos()
// 歩行ループ
basic.forever(function () {
    if (isWalking) {
        trotStepA()
        basic.pause(300)
        trotStepB()
        basic.pause(300)
    }
})
