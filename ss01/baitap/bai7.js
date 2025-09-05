function sumArrays(...arrays) {
    let result = [];
    for (let i = 0; i < arrays.length; i++) {
        let sum = 0;
        for (let j = 0; j < arrays[i].length; j++) {
            sum += arrays[i][j];
        }
        result.push(sum);
    }
    return result;
}
