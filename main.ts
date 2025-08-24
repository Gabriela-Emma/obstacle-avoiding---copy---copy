let distance = 0
hummingbird.startHummingbird()
basic.forever(function () {
    // Read distance from sensor
    distance = hummingbird.getSensor(SensorType.Distance, ThreePort.One)
    basic.showNumber(distance)
    if (distance < 20) {
        // Obstacle detected: stop
        // Red LED to indicate stopping
        hummingbird.setTriLED(
        TwoPort.One,
        250,
        0,
        0
        )
        // Stop left wheel
        hummingbird.setRotationServo(FourPort.One, 0)
        // Stop right wheel
        hummingbird.setRotationServo(FourPort.Two, 0)
    } else {
        // No obstacle (distance >= 20): Green LED and move forward
        hummingbird.setTriLED(
        TwoPort.One,
        0,
        255,
        0
        )
        // Left wheel forward
        hummingbird.setRotationServo(FourPort.One, 80)
        // Right wheel forward
        hummingbird.setRotationServo(FourPort.Two, -80)
    }
})
