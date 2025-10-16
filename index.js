import Joi from 'joi';
import express from 'express';
const app = express();

const port = 3000;

app.use(express.json()); // JSON body parse etiwsh uchun middleware

//HTTP methods: GET, POST, PUT, DELETE

const books = [
    { id: 1, bookname: "Imon asoslari" },
    { id: 2, bookname: "Tavhid va shirk" },
    { id: 3, bookname: "Namozning hikmatlari" },
    { id: 4, bookname: "Ro'za va uning fazilati" },
    { id: 5, bookname: "Haqiqiy taqvo: Oila va jamiyat" },
    { id: 6, bookname: "Sunnatga rioya qilish" },
    { id: 7, bookname: "Duo va zikr" },
    { id: 8, bookname: "Bolalarni tarbiyalash" },
    { id: 9, bookname: "Qur'on va hadislarga kirish" },
    { id: 10, bookname: "O'zini tarbiyalash va poklik" }
];

//get (home)
app.get('/', (req, res) => {
    res.send(books);
});

//get
app.get('/api/books', (req, res) => {
    res.send(books)
});

//post
app.post('/api/books', (req, res) => {
    const { error } = validateBook(req.body)

    if (error) {
        return res.status(400).send(error.details[0].message);
    }
    const new_books = {
        id: books.length + 1,
        bookname: req.body.bookname
    };
    books.push(new_books);
    res.status(201).send(new_books);
});

//get by id 
app.get('/api/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).send('The book with the given ID was not found.')
    };
    res.send(book)
});

//put
app.put('/api/books/:id', (req, res) => {
    // kitobni bazadan izlab topishimiz kerak
    // Agarda kitob mavjuda bo'lmasa, 404 qaytaramiz
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).send('The book with the given ID was not found.')
    };

    // Agarda kitob topilsa, so'rovni validaciya qilish
    // Agarda so'rov validaciyadan o'tmasa, 400 qaytarish


    const { error } = validateBook(req.body)

    if (error) {
        return res.status(400).send(error.details[0].message);
    }

    // Validaciyadan o'tsa kitobni yangilaymiz
    book.bookname = req.body.bookname;
    // Yangilangan kitobni qaytarish
    res.send(book);
});

//delate
app.delete('/api/books/:id', (req, res) => {
    // kitobni id'si bo'yisha izlab topish
    // Agar topilmasa 404 qaytamiz
    // Agar tabilsa oni o'chirib tashlaymiz
    // Topilgan kitobni qaytarib beramiz

    const book = books.find((b) => b.id === parseInt(req.params.id));
    if (!book) {
        return res.status(404).send('The book with the given ID was not found.')
    }

    const bookIndex = books.indexOf(book);
    books.splice(bookIndex, 1);
    res.send(book);
});

const validateBook = (book) => {
    const bookSchema = Joi.object({
        bookname: Joi.string().required().min(3)
    });
    const { error } = bookSchema.validate(book);
    return { error };
}

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});