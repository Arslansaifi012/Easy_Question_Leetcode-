
const towSum = (arr, target) =>{
    let map = {} ;
    for(let i=0 ; i<arr.length ; i++ ){

        let subtractVal = target - arr[i] ;

        if (map[subtractVal]!==undefined) {
          return [map[subtractVal], i];
        
        }else{
            map[arr[i]] = i ;
        }
        
    }
    return[] ;

} 


let ans = towSum([2,7,6,3,15],9) ;
console.log(ans);
