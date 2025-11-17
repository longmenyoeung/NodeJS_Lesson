import * as fs from 'fs/promises'

// Creating Directory / floder / Read
try {
    //[fs.mkdir]create the folder
    // await fs.mkdir("c:\\nodejs\\courses\\men\\helo", {recursive:true}); 
    // console.log('floder Created');

    //[fs.readdir] Read the content if the file 
    // const files = await fs.readdir("c:\\demoapp");
    // for(const file of files){
    //     console.log(file);
    // }

} catch (error) {
    console.log(error)
}

// Remove Folder / directory
try {
    // [fs.rmdir] delete the folder
    await fs.rmdir('c:\\nodejs')
    // console.log('Folder Deleted');
} catch (error) {
    console.log(error);
}

// Create / write Files / Copy
try {
    // [writeFile] to create file and write letter in the files
    // await fs.writeFile('README.md', "Hello NodeJs");
    // console.log('Files created');


    // [fs.readFile] Read the file
    // const data = await fs.readFile('README.md', 'utf-8')
    // console.log(data)

    // [appendFile] add more text in the file
    // await fs.appendFile('README.md', 'Im new learner about Nodejs');


    // [copyFile] for copy the text
    // await fs.copyFile('README.md', 'info.txt'); //copy text in README.md / create info.txt with the text from Readme.md

    // [fs.stat] Get the information
    // const info = await fs.stat("info.txt");
    // console.log(info.isDirectory()) //false cuze it not folder
    // console.log(info.isFile()) // true cuz it file
} catch (error) {
    console.log(error)
}