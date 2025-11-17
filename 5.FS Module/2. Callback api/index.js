import * as fs from 'fs'

fs.mkdir('c:\\nodejs', function name(errr){
    if(errr){
        throw errr
    }else{
        console.log('Folder Created')
    }
})