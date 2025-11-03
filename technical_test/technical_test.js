/*
  Direction:
  Find maximum number of words from given sentences.
 
 Expected:
  23
 */
const display = document.getElementById("output")
display.innerHTML = "test change value"
const sentences = [
  'Mauris ultricies sed sapien eget malesuada. Suspendisse et aliquet odio, id ultrices erat. Praesent vehicula erat nulla. Aliquam a lorem urna. Donec.',
  'Duis at tellus et ex bibendum pellentesque sed in nibh. Sed aliquet, diam id mollis facilisis, massa metus accumsan elit, at mattis magna.',
  'Sed non nibh quam. Pellentesque eget ultrices diam. Aliquam diam justo, consectetur ac dui lobortis, vestibulum bibendum lorem. Sed porta pulvinar.',
];

function result(sentences) {
  // your code here
    let current_sentence = '';
    let max = 0;
    for(let i  = 0 ;i<sentences.length;i++){
        current_sentence = sentences[i];
        split_words = current_sentence.split(" ")
        if(max < split_words.length){
            max = split_words.length
        }
    }
  return max
}

console.log(result(sentences));
</script>
