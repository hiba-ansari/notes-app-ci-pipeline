const app = require('../../app')
const supertest = require('supertest')
const req = supertest(app)
const Note = require("../../models/note")
const mockingoose = require('mockingoose');

// Integration Tests programmatically test the API used by the application

describe('Add Note', () => {
    beforeEach(() => {
        mockingoose.resetAll();
        jest.clearAllMocks()
    })

    it('Should add a new note and redirect to login', async () => {
        const title = "[INTEGRATION TEST] New Note"
        const descDate = new Date()
        const desc = "This note was created at " + descDate

        // mock findOne()
        mockingoose(Note).toReturn({
            title: title,
            description: desc,
            createdAt: descDate
        }, 'findOne');

        const res = await req
            .post('/')
            .send({
                title: title,
                description: desc,
            })

        // check if note has been added to DB
        const savedNote = await Note.findOne({ title: title })

        expect(savedNote).not.toBeNull()
        expect(savedNote.description).toEqual(desc)
        expect(res.statusCode).toEqual(302)
        expect(res.headers['location']).toEqual('/')
    })
})
