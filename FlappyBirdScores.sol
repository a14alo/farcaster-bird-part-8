// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title FlappyBirdScores
 * @dev A simple contract to store and retrieve Flappy Bird game scores on Base
 * Users can submit their scores (free, only gas) and view the top 10 leaderboard
 */
contract FlappyBirdScores {
    struct Score {
        address player;
        uint256 score;
        uint256 timestamp;
    }

    // Array to store all scores
    Score[] private scores;
    
    // Mapping to track best score for each player
    mapping(address => uint256) public playerBestScore;
    
    // Events
    event ScoreSubmitted(address indexed player, uint256 score, uint256 timestamp);
    
    /**
     * @dev Submit a new score (free function, users only pay gas)
     * @param _score The score achieved in the game
     */
    function submitScore(uint256 _score) external {
        require(_score > 0, "Score must be greater than 0");
        
        // Update best score for player if this is higher
        if (_score > playerBestScore[msg.sender]) {
            playerBestScore[msg.sender] = _score;
        }
        
        // Add to scores array
        scores.push(Score({
            player: msg.sender,
            score: _score,
            timestamp: block.timestamp
        }));
        
        emit ScoreSubmitted(msg.sender, _score, block.timestamp);
    }
    
    /**
     * @dev Get the top 10 scores
     * @return Top 10 scores sorted by score (descending)
     */
    function getTopScores() external view returns (Score[] memory) {
        uint256 length = scores.length;
        if (length == 0) {
            return new Score[](0);
        }
        
        // Create a copy of scores array
        Score[] memory sortedScores = new Score[](length);
        for (uint256 i = 0; i < length; i++) {
            sortedScores[i] = scores[i];
        }
        
        // Simple bubble sort (inefficient but okay for small arrays)
        for (uint256 i = 0; i < length; i++) {
            for (uint256 j = i + 1; j < length; j++) {
                if (sortedScores[j].score > sortedScores[i].score) {
                    Score memory temp = sortedScores[i];
                    sortedScores[i] = sortedScores[j];
                    sortedScores[j] = temp;
                }
            }
        }
        
        // Return top 10 or less if array is smaller
        uint256 returnLength = length > 10 ? 10 : length;
        Score[] memory topScores = new Score[](returnLength);
        for (uint256 i = 0; i < returnLength; i++) {
            topScores[i] = sortedScores[i];
        }
        
        return topScores;
    }
    
    /**
     * @dev Get player's best score
     * @param _player Address of the player
     * @return Best score for the player
     */
    function getPlayerBestScore(address _player) external view returns (uint256) {
        return playerBestScore[_player];
    }
    
    /**
     * @dev Get total number of scores submitted
     * @return Total count of scores
     */
    function getTotalScores() external view returns (uint256) {
        return scores.length;
    }
}
