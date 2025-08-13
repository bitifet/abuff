const assert = require('assert');
const abuffer = require('../index.js');

describe('EOF pshift deadlock test', function() {
    it('pshift after EOF on empty buffer should reject with EOF', function(done) {
        // Set a timeout to ensure the test doesn't hang indefinitely
        this.timeout(1000);
        
        const buffer = new abuffer();
        
        // Signal EOF immediately on empty buffer
        buffer.eof(true);
        
        // This should reject immediately with "EOF", not hang
        buffer.pshift()
            .then(() => {
                done(new Error('pshift should have rejected with EOF'));
            })
            .catch((err) => {
                try {
                    assert.strictEqual(err, 'EOF', 'pshift should reject with "EOF"');
                    done();
                } catch (assertErr) {
                    done(assertErr);
                }
            });
    });
    
    it('ppop after EOF on empty buffer should reject with EOF (existing behavior)', function(done) {
        // This test verifies the existing ppop() behavior remains unchanged
        this.timeout(1000);
        
        const buffer = new abuffer();
        
        // Signal EOF immediately on empty buffer
        buffer.eof(true);
        
        // This should reject immediately with "EOF"
        buffer.ppop()
            .then(() => {
                done(new Error('ppop should have rejected with EOF'));
            })
            .catch((err) => {
                try {
                    assert.strictEqual(err, 'EOF', 'ppop should reject with "EOF"');
                    done();
                } catch (assertErr) {
                    done(assertErr);
                }
            });
    });
    
    it('pshift on non-empty buffer should work normally after EOF', function(done) {
        // Test that pshift still works normally when there's data in the buffer
        this.timeout(1000);
        
        const buffer = new abuffer();
        
        // Add some data first
        buffer.push('test-data');
        
        // Signal EOF
        buffer.eof(true);
        
        // This should resolve with the data, not reject
        buffer.pshift()
            .then((data) => {
                try {
                    assert.strictEqual(data, 'test-data', 'pshift should return the data');
                    done();
                } catch (assertErr) {
                    done(assertErr);
                }
            })
            .catch((err) => {
                done(new Error(`pshift should not have rejected: ${err}`));
            });
    });
});