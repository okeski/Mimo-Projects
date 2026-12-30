function convert(){
  let valueInput = document.getElementById('value-input');
  let unitSelect = document.getElementById('unit-select');
  let result = document.getElementById('result');

  let value = valueInput.value;
  let unit = unitSelect.value;

  if(value === '' || value.trim() === ''){
    return alert('Insert a number to convert')
  }else{
    if(unit === "miles"){
      let kilometers = value / 0.621371;
      result.innerText = `Result: ${kilometers.toFixed(2)}`
    }else if(unit === 'kilometers'){
      let miles = value * 0.621371;
      result.innerText = `Result: ${miles.toFixed(2)}`
    }
  }
}

