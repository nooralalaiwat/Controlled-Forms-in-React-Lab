import { useState } from 'react';

const bookshelf = () => {
 const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

 const [newbook,setBook] = useState ({title:"",author:""});

const handleInputchange=(event) =>{
    const{name,value}=event.target;

    setBook({
        ...newbook,
        [name]:value,

    });
};

const handleSubmit = (event) => {
    event.preventDefault();

    setBooks([...books,newbook]);
    setNEWBPPK({title:"",author:""});
};


return (
<div className="bookshelfDiv">
  <div className="formDiv">
    <h3>ADD A BOOK</h3>


    <form> onSubmit={handleSubmit}
        <label>
            title:
            <input
          Name="title"
          Value={newbook.title}
          onChange={handleInputChange}
/>
        </label>

        <label>
            AUTHOR:
            <input
            Name="author"
             Value={newbook.author}
          onChange={handleInputChange}
/>
        </label>

        <button> type="submit"add book</button>
    </form>
  </div>
  <div className="bookCardsDiv">{books.map((book,index) => (
    <div className='bookcard' key={index}>
        <h4>{book.title}</h4>
        <p>{book.author}</p>
    </div>
  ))}
</div>
</div>
);
};
