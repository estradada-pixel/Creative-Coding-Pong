#include <Adafruit_CircuitPlayground.h>

bool leftButtonPress;
bool rightButtonPress;
bool sliderFlipSwitch;

const int leftPress = 1;
const int rightPress = 3;
const int switchFlip = 6;
int val = 0;


void setup() {
  // put your setup code here, to run once:
  CircuitPlayground.begin();
  pinMode(leftPress, INPUT);
  pinMode(rightPress, INPUT);
  pinMode(switchFlip, INPUT);

  Serial.begin(9600);

}

void loop() {
  // put your main code here, to run repeatedly:
  leftButtonPress = CircuitPlayground.leftButton();
  rightButtonPress = CircuitPlayground.rightButton();
  sliderFlipSwitch = CircuitPlayground.slideSwitch();

  if (leftButtonPress) {
      CircuitPlayground.setPixelColor(1, 0, 255, 0);
      CircuitPlayground.setPixelColor(3, 0, 255, 0);
      val = digitalRead(1);
      Serial.println(val + 1);
  }
  else {
    CircuitPlayground.setPixelColor(1, 0, 0, 0);
    CircuitPlayground.setPixelColor(3, 0, 0, 0);
  }
  
  if (rightButtonPress) {
    CircuitPlayground.setPixelColor(8, 0, 0, 255);
    CircuitPlayground.setPixelColor(6, 0, 0, 255);
    val = digitalRead(3);
    Serial.println(val + 3);
  }
  else {
    CircuitPlayground.setPixelColor(8, 0, 0, 0);
    CircuitPlayground.setPixelColor(6, 0, 0, 0);
  }

  if (sliderFlipSwitch) {
    CircuitPlayground.setPixelColor(0, 255, 0, 0);
    CircuitPlayground.setPixelColor(2, 128, 128, 0);
    CircuitPlayground.setPixelColor(4, 0, 255, 0);
    CircuitPlayground.setPixelColor(5, 0, 128, 128);
    CircuitPlayground.setPixelColor(7, 0, 0, 255);
    CircuitPlayground.setPixelColor(9, 128, 0, 128);
    val = digitalRead(6);
    Serial.println(val + 6);
  }
  else {
    CircuitPlayground.setPixelColor(0, 0, 0, 0);
    CircuitPlayground.setPixelColor(2, 0, 0, 0);
    CircuitPlayground.setPixelColor(4, 0, 0, 0);
    CircuitPlayground.setPixelColor(5, 0, 0, 0);
    CircuitPlayground.setPixelColor(7, 0, 0, 0);
    CircuitPlayground.setPixelColor(9, 0, 0, 0);
  }

    if (leftButtonPress == false && rightButtonPress == false && sliderFlipSwitch == false) {
    val = 0;
    Serial.println(val);
  }

  delay(80);

}
