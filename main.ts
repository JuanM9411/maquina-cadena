// Button A - Obstacle Avoidance Mode
input.onButtonPressed(Button.A, function () {
    basic.showString("AVOID")
    while (!(input.buttonIsPressed(Button.A))) {
        distance = mbit_Robot.Ultrasonic_Car()
        if (distance > 0 && distance < 15) {
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Back, 60)
            basic.pause(500)
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_SpinRight, 60)
            basic.pause(800)
        } else {
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Run, 60)
        }
        basic.pause(100)
    }
    mbit_Robot.CarCtrl(mbit_Robot.CarState.Car_Stop)
})
// Button B - Line Following Mode
input.onButtonPressed(Button.B, function () {
    basic.showString("LINE")
    while (!(input.buttonIsPressed(Button.B))) {
        // Use the correct line sensor functions
        // Left line sensor on P1
        leftLine = pins.digitalReadPin(DigitalPin.P1)
        // Right line sensor on P2
        rightLine = pins.digitalReadPin(DigitalPin.P2)
        // For black line on white surface: 0=line detected, 1=no line
        if (leftLine == 0 && rightLine == 1) {
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Left, 30)
        } else if (leftLine == 1 && rightLine == 0) {
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Right, 30)
        } else {
            mbit_Robot.CarCtrlSpeed(mbit_Robot.CarState.Car_Run, 30)
        }
        basic.pause(50)
    }
    mbit_Robot.CarCtrl(mbit_Robot.CarState.Car_Stop)
})
let rightLine = 0
let leftLine = 0
let distance = 0
distance = 20
leftLine = 10
rightLine = 5
