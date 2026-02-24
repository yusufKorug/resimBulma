
from selenium import webdriver
import time
from datetime import datetime

driver = webdriver.Chrome()  

driver.get("https://www.tesla.com/tr_tr")
target = "18:30:00"
while True:
    now = datetime.now().strftime("%H:%M:%S")
    if now >= target:
        try:
            button = driver.find_element("id", "katilButonu") 
            button.click()
            break
        except:
            pass
    time.sleep(0.1)
